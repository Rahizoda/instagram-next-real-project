"use client";
import React, { useState, useRef, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Stepper, Step, StepLabel, Button, Typography,
  TextField, Box, Slider, IconButton, Popover, Grid, Card, CardMedia, CardContent
} from '@mui/material';
import West from '@mui/icons-material/West';
import Close from '@mui/icons-material/Close';
import Download from '@mui/icons-material/Download';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import AspectRatio from '@mui/icons-material/AspectRatio';
import Visibility from '@mui/icons-material/Visibility';
import { usePostReels } from '@/store/shared/shared';

const RotateCcw = RotateLeftIcon;

const steps = ['Выбор медиа', 'Редактирование', 'Детали'];

// Filter definitions
const filterDefs = [
  { key: 'brightness', label: 'Яркость', min: 0, max: 200, unit: '%', defaultValue: 100 },
  { key: 'contrast', label: 'Контраст', min: 0, max: 200, unit: '%', defaultValue: 100 },
  { key: 'saturation', label: 'Насыщенность', min: 0, max: 200, unit: '%', defaultValue: 100 },
  { key: 'hueRotate', label: 'Оттенок', min: 0, max: 360, unit: '°', defaultValue: 0 },
  { key: 'blur', label: 'Размытие', min: 0, max: 20, unit: 'px', defaultValue: 0 },
  { key: 'grayscale', label: 'Черно-белый', min: 0, max: 100, unit: '%', defaultValue: 0 },
  { key: 'sepia', label: 'Сепия', min: 0, max: 100, unit: '%', defaultValue: 0 },
  { key: 'invert', label: 'Инверсия', min: 0, max: 100, unit: '%', defaultValue: 0 },
];

// Предустановленные фильтры
const presetFilters = [
  { name: 'Оригинал', filters: { brightness: 100, contrast: 100, saturation: 100, hueRotate: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0 } },
  { name: 'Яркий', filters: { brightness: 120, contrast: 110, saturation: 120, hueRotate: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0 } },
  { name: 'Контрастный', filters: { brightness: 100, contrast: 130, saturation: 100, hueRotate: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0 } },
  { name: 'Теплый', filters: { brightness: 100, contrast: 100, saturation: 120, hueRotate: 30, blur: 0, grayscale: 0, sepia: 20, invert: 0 } },
  { name: 'Холодный', filters: { brightness: 100, contrast: 100, saturation: 110, hueRotate: 300, blur: 0, grayscale: 0, sepia: 0, invert: 0 } },
  { name: 'Ч/Б', filters: { brightness: 100, contrast: 120, saturation: 0, hueRotate: 0, blur: 0, grayscale: 100, sepia: 0, invert: 0 } },
];

const aspectRatios = [
  { name: '1:1', value: 1 },
  { name: '4:5', value: 0.8 },
  { name: '16:9', value: 16 / 9 }
];

const ImageEditor = ({ open, onClose }) => {
  const { addReels } = usePostReels()

  const [activeStep, setActiveStep] = useState(0);
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [fileType, setFileType] = useState('image');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [aspectRatio, setAspectRatio] = useState(1);
  const [aspectPopoverAnchor, setAspectPopoverAnchor] = useState(null);
  const [activeFilterTab, setActiveFilterTab] = useState(0);
  const [isImageVibrating, setIsImageVibrating] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState(
    Object.fromEntries(filterDefs.map(filter => [filter.key, filter.defaultValue]))
  );

  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  // Анимация вибрации при загрузке изображения
  useEffect(() => {
    if (filePreview) {
      setIsImageVibrating(true);
      const timer = setTimeout(() => {
        setIsImageVibrating(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [filePreview]);

  // ========== FILE INPUT ==========
  const onFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    const type = selectedFile.type.startsWith('video/') ? 'video' : 'image';
    setFileType(type);

    const reader = new FileReader();
    reader.onloadend = () => {
      setFilePreview(reader.result);
    };

    if (type === 'image') {
      reader.readAsDataURL(selectedFile);
    } else {
      const videoURL = URL.createObjectURL(selectedFile);
      setFilePreview(videoURL);
    }
  };

  // ========== STEPPER ==========
  const handleNext = () => setActiveStep(s => Math.min(s + 1, steps.length - 1));
  const handleBack = () => {
    if (activeStep === 0) handleClose();
    else setActiveStep(s => s - 1);
  };

  const handleClose = () => {
    onClose();
    setActiveStep(0);
    setFile(null);
    setFilePreview(null);
    setFileType('image');
    setTitle('');
    setDescription('');
    setAdvancedFilters(Object.fromEntries(filterDefs.map(filter => [filter.key, filter.defaultValue])));
    setAspectRatio(1);
    if (fileType === 'video' && filePreview) {
      try { URL.revokeObjectURL(filePreview); } catch (e) { }
    }
  };

  // ========== FILTER STYLE BUILDERS ==========
  const getSingleFilterStyle = (key, value) => {
    switch (key) {
      case 'brightness': return `brightness(${value}%)`;
      case 'contrast': return `contrast(${value}%)`;
      case 'saturation': return `saturate(${value}%)`;
      case 'hueRotate': return `hue-rotate(${value}deg)`;
      case 'blur': return `blur(${value}px)`;
      case 'grayscale': return `grayscale(${value}%)`;
      case 'sepia': return `sepia(${value}%)`;
      case 'invert': return `invert(${value}%)`;
      default: return '';
    }
  };

  const getAdvancedFilterStyle = () => {
    const f = advancedFilters;
    const parts = [
      `brightness(${f.brightness}%)`,
      `contrast(${f.contrast}%)`,
      `saturate(${f.saturation}%)`,
      `hue-rotate(${f.hueRotate}deg)`,
      `blur(${f.blur}px)`,
      `grayscale(${f.grayscale}%)`,
      `sepia(${f.sepia}%)`,
      `invert(${f.invert}%)`,
    ];
    return parts.join(' ');
  };

  // ========== RESET & DOWNLOAD & SUBMIT ==========
  const resetAll = () => {
    setAdvancedFilters(Object.fromEntries(filterDefs.map(filter => [filter.key, filter.defaultValue])));
  };

  const downloadImage = async () => {
    if (!filePreview) return;
    if (fileType === 'video') {
      alert('Скачивание видео с фильтрами в настоящее время недоступно в этой версии');
      return;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      ctx.filter = getAdvancedFilterStyle();
      ctx.drawImage(img, 0, 0);

      const link = document.createElement('a');
      link.download = 'edited-image.jpg';
      link.href = canvas.toDataURL('image/jpeg', 0.9);
      link.click();
    };

    img.src = filePreview;
  };

  const handleSubmit = async () => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = filePreview;
      });

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.filter = getAdvancedFilterStyle();
      ctx.drawImage(img, 0, 0);

      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));

      const formData = new FormData();
      formData.append('Title', title);
      formData.append('Content', description);
      formData.append('Images', blob, file.name);
      addReels(formData);
      handleClose();
    } catch (error) {
      console.error('Upload error:', error);
    }
  };

  // ========== FILTER CONTROL ==========
  const updateAdvancedFilter = (key, value) => {
    setAdvancedFilters(prev => ({ ...prev, [key]: value }));
  };

  const applyPresetFilter = (preset) => {
    setAdvancedFilters(preset.filters);
  };

  // Обработчики для соотношения сторон
  const handleAspectRatioClick = (event) => {
    setAspectPopoverAnchor(event.currentTarget);
  };

  const handleAspectRatioClose = () => {
    setAspectPopoverAnchor(null);
  };

  const changeAspectRatio = (ratio) => {
    setAspectRatio(ratio);
    handleAspectRatioClose();
    // Принудительно обновляем состояние для перерисовки
    setFilePreview(prev => prev + '');
  };


  useEffect(() => {
    return () => {
      if (fileType === 'video' && filePreview) {
        try { URL.revokeObjectURL(filePreview); } catch (e) { }
      }
    };
  }, [fileType, filePreview]);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      maxWidth="lg"
      fullWidth
      sx={{ '& .MuiDialog-paper': { height: '90vh' } }}
    >
      <DialogTitle sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #e0e0e0',
        py: 2
      }}>
        <IconButton onClick={handleBack}>
          <West />
        </IconButton>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          {steps[activeStep]}
        </Typography>
        <IconButton onClick={handleClose}>
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: 500,
        p: 0,
        overflow: 'hidden'
      }}>

        {activeStep === 0 && (
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '90%',
            height: 400,
            border: '2px dashed #ccc',
            borderRadius: 2,
            m: 3,
            overflow: 'hidden'
          }}>
            {filePreview ? (
              <Box sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {fileType === 'image' ? (
                  <Box sx={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    aspectRatio: aspectRatio
                  }}>
                    <img
                      src={filePreview}
                      alt="Preview"
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        width: 'auto',
                        height: 'auto',
                        aspectRatio: aspectRatio,
                        animation: isImageVibrating ? 'vibrate 0.5s ease-in-out' : 'none',
                        objectFit: 'contain'
                      }}
                    />
                  </Box>
                ) : (
                  <video
                    ref={videoRef}
                    src={filePreview}
                    controls
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      aspectRatio: aspectRatio,
                      animation: isImageVibrating ? 'vibrate 0.5s ease-in-out' : 'none',
                      objectFit: 'contain'
                    }}
                  />
                )}

                <IconButton
                  onClick={handleAspectRatioClick}
                  sx={{
                    position: 'absolute',
                    bottom: 10,
                    right: 10,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'rgba(0,0,0,0.7)'
                    }
                  }}
                >
                  <AspectRatio />
                </IconButton>

                <Popover
                  open={Boolean(aspectPopoverAnchor)}
                  anchorEl={aspectPopoverAnchor}
                  onClose={handleAspectRatioClose}
                  anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                  }}
                  transformOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center',
                  }}
                >
                  <Box sx={{ p: 2 }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Соотношение сторон
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {aspectRatios.map((ratio) => (
                        <Button
                          key={ratio.name}
                          variant={aspectRatio === ratio.value ? "contained" : "outlined"}
                          onClick={() => changeAspectRatio(ratio.value)}
                          size="small"
                        >
                          {ratio.name}
                        </Button>
                      ))}
                    </Box>
                  </Box>
                </Popover>
              </Box>
            ) : (
              <>
                <label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    style={{ display: 'none' }}
                    onChange={onFileChange}
                    ref={fileInputRef}
                  />
                  <Button
                    component="span"
                    variant="contained"
                  >
                    Выбрать файл
                  </Button>
                </label>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                  Поддерживаются изображения и видео
                </Typography>
              </>
            )}
          </Box>
        )}

        {activeStep === 1 && filePreview && (
          <Box sx={{
            width: '100%',
            height: '100%',
            borderRadius: 2,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Header */}
            <Box sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              p: 2,
              borderBottom: '1px solid #e0e0e0',
              gap: 1
            }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                <label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    style={{ display: 'none' }}
                    onChange={onFileChange}
                    ref={fileInputRef}
                  />
                  <Button component="span">Сменить файл</Button>
                </label>
                <IconButton onClick={resetAll} color="error">
                  <RotateCcw />
                </IconButton>
              </Box>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button onClick={downloadImage} size="small" startIcon={<Download />} color="success">Скачать</Button>
              </Box>
            </Box>

            <Box sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              flex: 1,
              overflow: 'hidden'
            }}>

              <Box sx={{
                width: { xs: '100%', md: '25%' },
                p: 2,
                overflowY: 'auto',
                borderRight: { md: '1px solid #e0e0e0' },
                borderBottom: { xs: '1px solid #e0e0e0', md: 'none' }
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Visibility color="primary" />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Фильтры</Typography>
                </Box>

                {/* Tabs for filters */}
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                  <Button
                    variant={activeFilterTab === 0 ? "contained" : "text"}
                    onClick={() => setActiveFilterTab(0)}
                    size="small"
                    sx={{ mr: 1 }}
                  >
                    Готовые
                  </Button>
                  <Button
                    variant={activeFilterTab === 1 ? "contained" : "text"}
                    onClick={() => setActiveFilterTab(1)}
                    size="small"
                  >
                    Настройки
                  </Button>
                </Box>

                {activeFilterTab === 0 ? (
                  <Grid container spacing={1} sx={{ maxHeight: 300, overflowY: 'auto' }}>
                    {presetFilters.map((preset, index) => (
                      <Grid item xs={6} key={index}>
                        <Box
                          sx={{
                            cursor: 'pointer',
                            border: '1px solid',
                            borderRadius: 1,
                            overflow: 'hidden',
                            transition: 'transform 0.2s',
                            '&:hover': {
                              transform: 'scale(1.05)',
                              borderColor: 'primary.main'
                            }
                          }}
                          onClick={() => applyPresetFilter(preset)}
                        >
                          <Box sx={{
                            height: 60,
                            position: 'relative',
                            filter: Object.entries(preset.filters)
                              .map(([key, value]) => getSingleFilterStyle(key, value))
                              .join(' ')
                          }}>
                            {fileType === 'image' ? (
                              <img
                                src={filePreview}
                                alt={preset.name}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover'
                                }}
                              />
                            ) : (
                              <video
                                src={filePreview}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover'
                                }}
                                muted
                                onMouseOver={e => e.target.play()}
                                onMouseOut={e => { e.target.pause(); e.target.currentTime = 0; }}
                              />
                            )}
                          </Box>
                          <Typography variant="caption" display="block" textAlign="center" sx={{ p: 0.5 }}>
                            {preset.name}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxHeight: 400, overflowY: 'auto' }}>
                    {filterDefs.map(filter => (
                      <Box key={filter.key} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2">{filter.label}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {advancedFilters[filter.key]}{filter.unit}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                          <Box sx={{
                            width: 72,
                            height: 48,
                            borderRadius: 1,
                            overflow: 'hidden',
                            border: '1px solid #e0e0e0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            {fileType === 'image' ? (
                              <img
                                src={filePreview}
                                alt="thumb"
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  filter: getSingleFilterStyle(filter.key, advancedFilters[filter.key]),
                                  transition: 'filter 0.3s ease'
                                }}
                                draggable={false}
                              />
                            ) : (
                              <video
                                src={filePreview}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  filter: getSingleFilterStyle(filter.key, advancedFilters[filter.key]),
                                  transition: 'filter 0.3s ease'
                                }}
                                muted
                                onMouseOver={e => e.target.play()}
                                onMouseOut={e => { e.target.pause(); e.target.currentTime = 0; }}
                              />
                            )}
                          </Box>

                          <Box sx={{ flex: 1 }}>
                            <Slider
                              value={advancedFilters[filter.key]}
                              onChange={(e, value) => updateAdvancedFilter(filter.key, value)}
                              min={filter.min}
                              max={filter.max}
                              size="small"
                            />
                          </Box>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>

              {/* Canvas */}
              <Box sx={{
                flex: 1,
                p: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'auto',
              }}>
                <Box sx={{
                  position: 'relative',
                  borderRadius: 2,
                  overflow: 'hidden',
                  boxShadow: 3,
                  width: '100%',
                  maxWidth: '100%',
                  maxHeight: '100%',
                  aspectRatio: aspectRatio,
                }}>
                  <Box
                    ref={canvasRef}
                    sx={{
                      position: 'relative',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    {fileType === 'image' ? (
                      <img
                        src={filePreview}
                        alt="Editor canvas"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          aspectRatio: aspectRatio,
                          filter: getAdvancedFilterStyle(),
                          transition: 'filter 0.3s ease'
                        }}
                        draggable={false}
                      />
                    ) : (
                      <video
                        ref={videoRef}
                        src={filePreview}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          aspectRatio: aspectRatio,
                          filter: getAdvancedFilterStyle(),
                          transition: 'filter 0.3s ease'
                        }}
                        controls
                        draggable={false}
                      />
                    )}
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        )}

        {activeStep === 2 && (
          <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2, p: 3, overflow: 'auto' }}>
            <TextField fullWidth label="Заголовок *" value={title} onChange={(e) => setTitle(e.target.value)} />
            <TextField fullWidth multiline rows={4} label="Описание" value={description} onChange={(e) => setDescription(e.target.value)} />

            {filePreview && (
              <Card>
                <CardMedia
                  component={fileType === 'image' ? 'img' : 'video'}
                  src={filePreview}
                  alt="Preview"
                  controls={fileType === 'video'}
                  sx={{
                    height: 200,
                    objectFit: 'contain',
                    aspectRatio: aspectRatio,
                    filter: getAdvancedFilterStyle()
                  }}
                />
                <CardContent>
                  <Typography gutterBottom variant="h6" component="div">
                    {title || 'Без названия'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {description || 'Описание отсутствует'}
                  </Typography>
                </CardContent>
              </Card>
            )}
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        {activeStep < steps.length - 1 ? (
          <Button onClick={handleNext} disabled={activeStep === 0 && !file} variant="contained">Далее</Button>
        ) : (
          <Button onClick={handleSubmit} variant="contained" color="success">Сохранить</Button>
        )}
      </DialogActions>

      <input ref={fileInputRef} type="file" accept="image/*,video/*" onChange={onFileChange} style={{ display: 'none' }} />

      <style jsx global>{`
        @keyframes vibrate {
          0% { transform: translate(0); }
          20% { transform: translate(0); }
          40% { transform: translate(0); }
          60% { transform: translate(0)}
          80% { transform: translate(0)}
          100% { transform: translate(0); }
        }
        img, video {
          max-inline-size: 100%;
          max-block-size: 100%;
          object-fit: contain;
        }
      `}</style>
    </Dialog>
  );
};

export default ImageEditor;
