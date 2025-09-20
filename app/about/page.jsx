export default function About() {
  return (
    <div className="flex justify-center items-start sm:items-center w-full min-h-[calc(100vh-70px)] px-4 sm:px-6 py-6 sm:py-10 bg-yellow-200">
      <div className="nes-container is-rounded w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl bg-yellow-100 p-4 sm:p-6 md:p-8 space-y-4">

        {/* Cat Meme Image */}
        <div className="flex justify-center mb-4">
          <img
            src="/cat-about.jpg" // put a funny cat meme in public folder
            alt="Funny Cat Meme"
            className="w-40 sm:w-48 h-40 sm:h-48 object-cover rounded-md border-4 border-orange-300"
            style={{imageRendering: 'pixelated'}}
          />
        </div>

        <p className="nes-text is-primary">
        You already know about me… 🙈
        </p>
        <p className="nes-text is-success">
        This site is secretly powered by cat magic and tiny meows. 🐱✨
        </p>


      </div>
    </div>
  );
}
