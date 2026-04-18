import type { Category } from "./content";

export type Question = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Quiz = {
  id: Category;
  title: string;
  description: string;
  questions: Question[];
};

export const quizzes: Quiz[] = [
  {
    id: "climate",
    title: "Quiz de Cambio Climático",
    description: "Evalúa lo que sabes sobre el calentamiento global.",
    questions: [
      {
        question: "¿Cuál es el principal gas de efecto invernadero emitido por las actividades humanas?",
        options: ["Oxígeno (O₂)", "Dióxido de carbono (CO₂)", "Nitrógeno (N₂)", "Helio (He)"],
        correctIndex: 1,
        explanation: "El CO₂ es el principal gas de efecto invernadero generado por la quema de combustibles fósiles.",
      },
      {
        question: "¿Qué fenómeno produce el derretimiento de los glaciares?",
        options: ["El aumento de las precipitaciones", "El aumento de la temperatura global", "La actividad sísmica", "La rotación terrestre"],
        correctIndex: 1,
        explanation: "El calentamiento global eleva la temperatura promedio del planeta, derritiendo los glaciares.",
      },
      {
        question: "¿Cuál de estas acciones ayuda a reducir el cambio climático?",
        options: ["Usar más vehículos a gasolina", "Talar bosques", "Usar transporte público o bicicleta", "Aumentar el consumo eléctrico"],
        correctIndex: 2,
        explanation: "Reducir el uso del automóvil disminuye las emisiones de CO₂.",
      },
      {
        question: "¿Qué acuerdo internacional busca limitar el calentamiento global?",
        options: ["Tratado de Versalles", "Acuerdo de París", "Pacto de Varsovia", "Tratado de Kioto Plus"],
        correctIndex: 1,
        explanation: "El Acuerdo de París (2015) busca limitar el aumento de temperatura por debajo de 2°C.",
      },
      {
        question: "¿Qué es la huella de carbono?",
        options: ["Una marca en el suelo", "La cantidad de gases de efecto invernadero que emitimos", "Un tipo de combustible", "Una huella fósil"],
        correctIndex: 1,
        explanation: "Mide el impacto de nuestras actividades en términos de gases emitidos.",
      },
    ],
  },
  {
    id: "deforestation",
    title: "Quiz de Deforestación",
    description: "Pon a prueba tus conocimientos sobre los bosques.",
    questions: [
      {
        question: "¿Cuál es una de las principales causas de la deforestación?",
        options: ["La lluvia ácida", "La expansión agrícola y ganadera", "Los terremotos", "El viento"],
        correctIndex: 1,
        explanation: "La agricultura y ganadería extensivas son las mayores causas de pérdida forestal.",
      },
      {
        question: "¿Por qué los bosques son llamados 'pulmones del planeta'?",
        options: ["Porque tienen forma de pulmón", "Porque absorben CO₂ y producen oxígeno", "Porque respiran como humanos", "Porque expulsan vapor"],
        correctIndex: 1,
        explanation: "Los árboles capturan CO₂ y liberan oxígeno mediante la fotosíntesis.",
      },
      {
        question: "¿Qué consecuencia trae la deforestación a la biodiversidad?",
        options: ["La aumenta", "La conserva", "Provoca pérdida de hábitats y especies", "No la afecta"],
        correctIndex: 2,
        explanation: "Sin bosques, miles de especies pierden su hogar y se extinguen.",
      },
      {
        question: "¿Qué bosque es conocido como el más grande del mundo?",
        options: ["El bosque del Congo", "La Amazonía", "El bosque boreal", "Los bosques templados"],
        correctIndex: 1,
        explanation: "La selva amazónica es el bosque tropical más extenso del planeta.",
      },
      {
        question: "¿Cuál es una solución frente a la deforestación?",
        options: ["Talar más rápido", "Reforestar y proteger áreas naturales", "Quemar bosques", "Usar más papel"],
        correctIndex: 1,
        explanation: "Reforestar y crear áreas protegidas ayuda a recuperar los ecosistemas.",
      },
    ],
  },
  {
    id: "renewable",
    title: "Quiz de Energía Renovable",
    description: "Descubre cuánto sabes sobre energías limpias.",
    questions: [
      {
        question: "¿Cuál de las siguientes es una fuente de energía renovable?",
        options: ["Petróleo", "Carbón", "Solar", "Gas natural"],
        correctIndex: 2,
        explanation: "La energía solar proviene del sol, una fuente inagotable.",
      },
      {
        question: "¿Qué dispositivo aprovecha la energía del viento?",
        options: ["Panel solar", "Turbina eólica", "Hidroeléctrica", "Reactor nuclear"],
        correctIndex: 1,
        explanation: "Las turbinas eólicas convierten el movimiento del viento en electricidad.",
      },
      {
        question: "¿Cuál es la principal ventaja de las energías renovables?",
        options: ["Son contaminantes", "Se agotan rápido", "No emiten gases de efecto invernadero", "Son muy caras siempre"],
        correctIndex: 2,
        explanation: "Producen energía limpia, sin emisiones que dañen el clima.",
      },
      {
        question: "¿Qué tipo de energía aprovecha el agua de los ríos?",
        options: ["Eólica", "Geotérmica", "Hidroeléctrica", "Solar"],
        correctIndex: 2,
        explanation: "Las represas usan el flujo del agua para generar electricidad.",
      },
      {
        question: "¿Cuál de estas energías usa el calor interno de la Tierra?",
        options: ["Solar", "Eólica", "Geotérmica", "Mareomotriz"],
        correctIndex: 2,
        explanation: "La energía geotérmica aprovecha el calor del subsuelo terrestre.",
      },
    ],
  },
];
