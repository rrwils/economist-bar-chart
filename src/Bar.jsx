import { scaleBand, scaleLinear } from "d3";

export const data = [
  { count: 6, name: "Hantavirus" },
  { count: 7, name: "Tularemia" },
  { count: 7, name: "Dengue" },
  { count: 9, name: "Ebola" },
  { count: 11, name: "E. coli" },
  { count: 15, name: "Tuberculosis" },
  { count: 17, name: "Salmonella" },
  { count: 18, name: "Vaccinia" },
  { count: 54, name: "Brucella" },
];

const width = 650;
const height = 400;
const margin = { top: 25, right: 20, bottom: 10, left: 4 };

export const Bar = () => {
    const sortedData = [...data].sort((a, b) => b.count - a.count);

    const xScale = scaleLinear()
        .domain([0, Math.max(...sortedData.map(d => d.count))])
        .range([0, width - margin.left - margin.right]);

    const yScale = scaleBand()
        .domain(sortedData.map(d => d.name))
        .range([0, height - margin.top - margin.bottom])
        .padding(0.3);

    return (
        <svg width={width} height={height}>
            <g transform={`translate(${margin.left}, ${margin.top})`}>

                {/* Gridlines */}
                {Array.from({ length: 12 }, (_, i) => i * 5).map(tick => (
                    <>
                        <line
                            key={tick}
                            x1={xScale(tick)}
                            y1={7}
                            x2={xScale(tick)}
                            y2={height - margin.top - margin.bottom - 10}
                            stroke={tick === 0 ? "black" : "#808080"}
                            strokeWidth="1"
                            opacity={tick === 0 ? 0.8 : 0.2}
                        />
                        <text
                            x={xScale(tick)}
                            y={3}
                            textAnchor="middle"
                            fill="#808080"
                            fontSize="12"
                            fontWeight="450"
                        >
                            {tick}
                        </text>
                    </> 
                ))}

                {sortedData.map((d) => (
                    <g key={d.name}>
                        <rect 
                            x={0} 
                            y={yScale(d.name)} 
                            width={xScale(d.count)} 
                            height={24.545} 
                            fill="#076fa2" />
                        <text
                            x={d.count > 8 ? 5 : xScale(d.count) + 5}
                            y={yScale(d.name) + yScale.bandwidth() / 2}
                            dy=".25em"
                            fill={d.count > 8 ? "#fff" : "#076fa2"}
                            fontSize="14"
                            fontFamily="Roboto, sans-serif"
                        >
                            {d.name}
                        </text>
                    </g>
                ))}

            </g>
        </svg>
    );
}



