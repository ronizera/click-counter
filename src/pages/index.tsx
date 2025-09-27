import { useState } from "react"



export default function Home() {
  //Cria o contador inicial
  const [contador, setContador] = useState(0)

  //Funcao para aumentar o contador
  const aumentar = () => {
    setContador(contador + 1)
  }
  //Funcao para diminuir o contador
  const diminuir = () => {
    setContador(contador - 1)
  }
  //Funcao para resetar o contador
  const resetar = () => {
    setContador(0)
  }

  return (
    <div className="flex flex-col items-center  justify-center mt-20">
      <h1 className=" text-2xl">Contador: {contador}</h1>
      <div className="flex gap-4 mt-5">
        <button className="cursor-pointer text-white bg-green-400 rounded-2xl px-4 py-2 hover:bg-green-700" onClick={aumentar}>Aumentar</button>
        <button className="cursor-pointer text-white bg-red-400 rounded-2xl px-4 py-2 hover:bg-red-700" onClick={diminuir}>Diminuir</button>
        <button className="cursor-pointer text-white bg-gray-400 rounded-2xl px-4 py-2 hover:bg-gray-700" onClick={resetar}>Resetar</button>


      </div>

    </div>
  );
}
