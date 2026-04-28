export interface SpecCategory {
  title: string;
  icon: string;
  specs: Spec[];
}

export interface Spec {
  label: string;
  value: string;
}

// Portuguese Specifications
export const supraSpecsPT: SpecCategory[] = [
  {
    title: "Motor",
    icon: "engine",
    specs: [
      { label: "Tipo", value: "6 cilindros em linha, sobrealimentado" },
      { label: "Cilindrada", value: "2997 cc" },
      { label: "Potência", value: "330 cv @ 6000 RPM" },
      { label: "Torque", value: "441 Nm @ 4000 RPM" },
      { label: "Alimentação", value: "Injeção eletrônica" },
      { label: "Taxa de compressão", value: "8.4:1" },
    ],
  },
  {
    title: "Desempenho",
    icon: "speed",
    specs: [
      { label: "Velocidade máxima", value: "250 km/h" },
      { label: "Aceleração 0-100", value: "5.1 s" },
      { label: "Transmissão", value: "Manual 6 velocidades" },
      { label: "Tração", value: "Traseira (RWD)" },
      { label: "Freios", value: "Discos ventilados" },
    ],
  },
  {
    title: "Dimensões",
    icon: "ruler",
    specs: [
      { label: "Comprimento", value: "451.5 cm" },
      { label: "Largura", value: "181.0 cm" },
      { label: "Altura", value: "127.5 cm" },
      { label: "Distância entre eixos", value: "255.0 cm" },
      { label: "Portas", value: "3" },
      { label: "Lugares", value: "4" },
    ],
  },
  {
    title: "Peso e Capacidades",
    icon: "weight",
    specs: [
      { label: "Peso", value: "1615 kg" },
      { label: "Tanque de gasolina", value: "80 litros" },
      { label: "Porta-malas", value: "185 litros" },
      { label: "Autonomia", value: "~800 km" },
    ],
  },
  {
    title: "Consumo",
    icon: "fuel",
    specs: [
      { label: "Consumo médio", value: "11.0 L/100 km" },
      { label: "Consumo urbano", value: "~13 L/100 km" },
      { label: "Consumo estrada", value: "~9 L/100 km" },
      { label: "Eficiência", value: "21 MPG (US)" },
    ],
  },
];

export const supraSpecsEN: SpecCategory[] = [
  {
    title: "Engine",
    icon: "engine",
    specs: [
      { label: "Type", value: "6 inline cylinders, turbocharged" },
      { label: "Displacement", value: "2997 cc" },
      { label: "Power", value: "330 hp @ 6000 RPM" },
      { label: "Torque", value: "441 Nm @ 4000 RPM" },
      { label: "Fuel System", value: "Electronic injection" },
      { label: "Compression Ratio", value: "8.4:1" },
    ],
  },
  {
    title: "Performance",
    icon: "speed",
    specs: [
      { label: "Max Speed", value: "250 km/h" },
      { label: "0-100 Acceleration", value: "5.1 s" },
      { label: "Transmission", value: "Manual 6-speed" },
      { label: "Drivetrain", value: "Rear (RWD)" },
      { label: "Brakes", value: "Ventilated discs" },
    ],
  },
  {
    title: "Dimensions",
    icon: "ruler",
    specs: [
      { label: "Length", value: "451.5 cm" },
      { label: "Width", value: "181.0 cm" },
      { label: "Height", value: "127.5 cm" },
      { label: "Wheelbase", value: "255.0 cm" },
      { label: "Doors", value: "3" },
      { label: "Seats", value: "4" },
    ],
  },
  {
    title: "Weight & Capacity",
    icon: "weight",
    specs: [
      { label: "Weight", value: "1615 kg" },
      { label: "Fuel Tank", value: "80 liters" },
      { label: "Trunk", value: "185 liters" },
      { label: "Range", value: "~800 km" },
    ],
  },
  {
    title: "Consumption",
    icon: "fuel",
    specs: [
      { label: "Average Consumption", value: "11.0 L/100 km" },
      { label: "Urban Consumption", value: "~13 L/100 km" },
      { label: "Highway Consumption", value: "~9 L/100 km" },
      { label: "Efficiency", value: "21 MPG (US)" },
    ],
  },
];

export const supraSpecs: SpecCategory[] = supraSpecsPT;
