export const projects = [
  {
    id: 1,
    title: 'FullStack Task Manager',
    status: 'Concluído',
    comingSoon: false,
    description:
      'Projeto FullStack: lista de tarefas com autenticação, utilizando React no front-end, Node.js e Express no back-end, e MySQL como banco de dados.',
    stack: ['React', 'CSS', 'Node.js', 'MySQL', 'Express'],
    highlights: ['Aprendi Back-end, CRUD, JWT, Criar API, Conexão com Banco de Dados', 'Desafio que resolvi: Aprender a criar um back-end do zero, com autenticação e conexão com banco de dados.'],
    links: {
      demo: '',
      code: 'https://github.com/samuelsilvaa/fullstack-task-manager.git',
    },
    atom: { x: 22, y: 68, size: 34 },
    symbols: '<>{}/=',
  },
  {
    id: 2,
    title: 'Finances API',
    status: 'Em andamento',
    comingSoon: false,
    description: 'Projeto Back-end: API de finanças pessoais, utilizando Node.js, TypeScript, Express, PostgreSQL e Docker. O projeto está em desenvolvimento e será aprimorado com novas funcionalidades.',
    stack: ['Node.js', 'PostgreSQL', 'Express', 'Docker', 'TypeScript'],
    highlights: ['EM ANDAMENTO', 'EM ANDAMENTO'],
    links: {
      demo: '',
      code: 'https://github.com/samuelsilvaa/finances-api-ts.git',
    },
    atom: { x: 45, y: 36, size: 32 },
    symbols: '=>;()%*',
  },
  {
    id: 3,
    title: 'Em breve',
    comingSoon: true,
    description:
      'Este espaço está reservado para um próximo projeto.',
    stack: [],
    highlights: [],
    links: {},
    atom: { x: 69, y: 59, size: 38 },
    symbols: '#%*',
  },
  {
    id: 4,
    title: 'Em breve',
    comingSoon: true,
    description:
      'Este espaço está reservado para um próximo projeto.',
    stack: [],
    highlights: [],
    links: {},
    atom: { x: 86, y: 29, size: 26 },
    symbols: '#%*',
  },
]