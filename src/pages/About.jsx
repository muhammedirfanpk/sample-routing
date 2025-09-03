import React from 'react'

const About = () => {

   const cards = [
    {
      id: 1,
      title: "Software Development",
      description: "We design and build custom software solutions tailored to your business needs, ensuring performance, security, and scalability.",
      image: "https://i.pinimg.com/1200x/af/b3/79/afb3795400a39ec210b750ac8ad7cc74.jpg",
    },
    {
      id: 2,
      title: "Cloud Solutions",
      description: "Unlock the power of the cloud with secure, scalable, and cost-effective solutions that drive flexibility and growth.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMHXT7fnsOin39WwJAmDto4d6AWxEU7B4FwA&s",
    },
    {
      id: 3,
      title: "IT Consulting",
      description: "Our experts provide strategic guidance to optimize your technology, streamline operations, and accelerate digital transformation.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-Dm9yupZGZAN__XWf0I2Mf1PTpXMeD4barg&s",
    },
    {
      id: 4,
      title: "Services",
      description: "From development to deployment, we offer end-to-end IT services that empower your business to succeed in the digital era.",
      image: "https://t4.ftcdn.net/jpg/03/03/49/75/360_F_303497515_ZHOwfTtuo5sYpAeoqWRZnkXZNZDKZeMz.jpg",
    },
  ];


  return (
    <div className="">
       <section className="px-6 py-10 bg-gray-900 p-5">
        <div className='p-5'>
      <h2 className="text-3xl font-bold text-center mb-8"></h2>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className=" bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-sm text-white font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-400 text-sm">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
    </div>
  )
}

export default About
