import { useState } from 'react'
import Graph from '@/components/Graph';
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

function App() {
  const [linkHover, setLinkHover] = useState("");
  const [isLinkHover, setIsLinkHover] = useState(false)
  const [expression, setExpression] = useState("x^2");
  const [key, setKey] = useState(0);

  const changeLinkHover = (link: string) => {
    setLinkHover(link);
    setIsLinkHover(!isLinkHover);
  }

  const navLinks = ["link1", "link2", "link3", "link4"];
  const writeableKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "x", "y", "π", "e", "+", "-", "*", "/"];
  const numberKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "<", ">"];
  const specialKeys = ["x", "y", "π", "e", "sqrt", "abs", "pow", ".", "abc"];
  const operationKeys = ["+", "-", "*", "/", "s", "del", "↵", "analizar"];

  const writeKeys = (element: string) => {
    if (writeableKeys.includes(element)) {
      setExpression(expression + element);
    } else {
      doSpecialKeys(element);
    }
    checkExpression(element);
  }

  const checkExpression = (element: string) => {
    const regex = /[a-z]{2,}|\w[a-z]|[a-z]\w|\+$|-$|\\$|\*$|\^{2,}$/i;
    if (regex.test(expression + element)) {
      return;
    }
    setKey(key + 1);
  }

  const doSpecialKeys = (element: string) => {
    switch (element) {
      case "del":
        setExpression(expression.slice(0, expression.length - 1));
        break;
      case "pow":
        setExpression(expression + "^");
        break;
      case "sqrt":
        setExpression(expression + "\\sqrt[3]{x}");
        break;
    }
  }

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      <nav className='px-6 py-4 border-b border-[#333]'>
        <div className='flex justify-between items-center'>
          <span className='text-white font-[Roboto_mono] font-bold tracking-wider text-xl'>
            ArLeo
          </span>
          <ul className='flex gap-8'>
            {navLinks.map((linkName, index) => {
              return (
                <li key={index} className={`text-[#999] cursor-pointer font-[Roboto_mono] text-base transition duration-200
                  ${linkHover == linkName && ("!text-white")} 
                  ${(isLinkHover && !(linkHover == linkName)) ? ("!text-[#666]") : ("")}
                  `}
                  onMouseEnter={(e) => changeLinkHover(e.currentTarget.innerText)}
                  onMouseLeave={(e) => changeLinkHover("")}
                >
                  {linkName}
                </li>
              )
            })}
          </ul>
          <div className='flex items-center font-[Roboto_mono] text-sm gap-3'>
            <span className='text-[#999] px-4 py-2 cursor-pointer hover:text-white transition'>
              Registrate
            </span>
            <span className='bg-white rounded-lg text-black px-4 py-2 cursor-pointer hover:bg-[#e0e0e0] transition'>
              Inicia Sesión
            </span>
          </div>
        </div>
      </nav>

      <main className='px-6 py-6 text-white'>
        <h4 className='text-3xl font-[Roboto_mono] tracking-wide font-bold mb-6'>
          Bienvenido, usuario
        </h4>

        <div className='flex gap-4 h-[560px]'>
          <div className='flex-1 p-5 border border-[#333] rounded-lg bg-[#252525]'>
            <span className='text-lg font-[Roboto_mono] block mb-4'>
              Analiza tu función
            </span>

            <div className='mb-4 p-3 border border-[#444] rounded-lg bg-[#1a1a1a]'>
              <InlineMath math={`f(x) = ${expression}`} />
            </div>

            <div className='flex gap-2 font-[Roboto_mono] text-sm'>
              <div className='flex-1 grid grid-cols-3 gap-1'>
                {specialKeys.map((value, index) => {
                  return (
                    <div
                      className='bg-[#333] hover:bg-[#444] text-white flex justify-center items-center py-2.5 cursor-pointer rounded transition'
                      key={index}
                      onClick={() => writeKeys(value)}
                    >
                      <span>{value}</span>
                    </div>
                  )
                })}
              </div>

              <div className='flex-1 grid grid-cols-3 gap-1'>
                {numberKeys.map((value, index) => {
                  return (
                    <div
                      className='bg-[#2a2a2a] hover:bg-[#333] text-white flex justify-center items-center py-2.5 cursor-pointer rounded transition'
                      key={index}
                      onClick={() => writeKeys(value)}
                    >
                      <span>{value}</span>
                    </div>
                  )
                })}
              </div>

              <div className='flex-1 grid grid-cols-2 gap-1'>
                {operationKeys.map((value, index) => {
                  return (
                    <div
                      className='bg-[#333] hover:bg-[#444] text-white flex justify-center items-center py-2.5 cursor-pointer rounded transition'
                      key={index}
                      onClick={() => writeKeys(value)}
                    >
                      <span>{value}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className='flex-1 bg-[#252525] border border-[#333] flex justify-center items-center rounded-lg'>
            <Graph expression={expression} derivExpression='2*x' className='w-full h-full' key={key} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App