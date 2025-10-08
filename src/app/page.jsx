"use client"
import StoryPreview from "@/components/pages/home/StoryPreview ";
import UsersComponent from "@/components/pages/home/UsersComponent ";



export default function Main() {
  return (
    <main className="flex items-start justify-between pr-[300px] " style={{
      minHeight: '100vh',
      color: 'black',
      fontFamily: `'Helvetica Neue', Helvetica, Arial, sans-serif`
    }}>
      <StoryPreview />
      <UsersComponent />
    </main>
  );

}
