const Hero = () => {
  return (
    <section className="flex md:flex-row flex-col-reverse justify-between">
      <div className="md:w-1/2 p-6 flex flex-col justify-center items-start">
        <img src="/images/logo.png" alt="logo" className="w-48 mb-10 "/>
        <h1 className="text-5xl font-bold mb-5">🚧Under Construction!</h1>
        <h4>We are currently developing this website, if you need help please click the button below..</h4>
        <a href="https://www.instagram.com/neooneid" className="bg-[#0F9D58] hover:bg-blue-500 transition-all hover:scale-110 text-white py-3 px-5 rounded-4xl mt-5 font-bold">Click Here</a>
      </div>
      <div className="relative md:w-1/2 md:h-screen h-96 bg-red-500">
        <img
          src="/images/hero.jpg"
          alt="hero"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>
      </div>
    </section>
  );
};

export default Hero;
