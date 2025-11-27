import { useEffect, useRef } from "react";
import functionPlot from "function-plot";
export default function Graph({ expression, derivExpression, className }: { expression: string, derivExpression:string, className: string }) {
    const calcRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if(!calcRef.current) return;
        const contentBounds = document.body.getBoundingClientRect();
       
        functionPlot({
            target: calcRef.current,
            
            yAxis: {domain: [-1, 9]},
            grid: false,
            data: [
                {
                    fn: expression,
                    derivative: {
                        fn: derivExpression,
                        updateOnMouseMove: true,
                    },
                },
            ],

        })
    }, [])
    return (
        <div className={`${className}`} ref={calcRef}>

        </div>
    )
}