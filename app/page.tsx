import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className= "bg-purple-300 p-4 text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl">
        <ul className="flex space-x-4 justify-center">
          <li className="hover:text-purple-600 cursor-pointer flex items-center">Sobre Nosotras</li>
          <li className="hover:text-purple-600 cursor-pointer flex items-center">Servicios</li>
          <li className="hover:text-purple-600 cursor-pointer flex items-center">Contacto</li>
        </ul>
      </div>
      <h1 className="text-3xl font-bold text-purple-800 text-black text-center" >Aletheia</h1>
      <section className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Bienvenidas a Aletheia</h1>
      <p className="text-lg text-gray-600 mb-8">El retiro católico que estabas buscando</p>
      <Image
        src="/aletheia-logo.png"
        alt="Aletheia Logo"
        width={200}
        height={200}
        className="mb-8"
      />
      <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition duration-300">
        ¡Anotarse!
      </button>
    </section>
    <footer className="bg-gray-200 text-center p-4">
      <p className="text-sm text-gray-600">Seguinos en redes sociales:</p>
      <div className="flex justify-center space-x-4 mb-4">
        <a href="#" className="text-gray-600 hover:text-gray-800">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="#" className="text-gray-600 hover:text-gray-800">
          <i className="fab fa-twitter"></i>
        </a>
        <a href="#" className="text-gray-600 hover:text-gray-800">
          <i className="fab fa-instagram"></i>
        </a>
      </div>
      <p>&copy; 2026 Aletheia. Todos los derechos reservados.</p>
    </footer>
    </>
  );
}
