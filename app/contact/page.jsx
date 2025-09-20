export default function Contact() {
  return (
    <div className="flex justify-center items-start sm:items-center w-full min-h-[calc(100vh-70px)] px-4 sm:px-6 py-6 sm:py-10 bg-yellow-200">
      <div className="nes-container is-rounded w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl bg-yellow-100 p-4 sm:p-6 md:p-8 space-y-4">

        {/* Cat Meme Image */}
        <div className="flex justify-center mb-4">
          <img
            src="/cat-meme.jpg" // put a funny cat meme in public folder
            alt="Funny Cat Meme"
            className="w-40 sm:w-48 h-40 sm:h-48 object-cover rounded-md border-4 border-orange-300"
          />
        </div>

        {/* Silly Contact Text */}
        <p className="nes-text is-primary text-center sm:text-left">
          Why do you want to contact me?? 😳
        </p>
        <p className="nes-text is-warning text-center sm:text-left">
          Sometimes I reply with meows just to keep things exciting. 😹✨
        </p>
        <p className="nes-text is-error text-center sm:text-left">
          Seriously… are you sure you want to risk it? 💥
        </p>

      </div>
    </div>
  );
}
