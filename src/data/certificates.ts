export type Certificate = {
  id: string
  title: string
  issuer: 'IBM' | 'KodeKloud' | 'Coursera'
  category: 'Machine Learning & Deep Learning' | 'MLOps & Model Tracking' | 'Data Engineering & SQL'
  verifyUrl?: string
  imageUrl: string
  description: string
  skills: string[]
  pdfPath?: string
  date?: string
}

export const certificateCategories = [
  'All',
  'Machine Learning & Deep Learning',
  'MLOps & Model Tracking',
  'Data Engineering & SQL',
]

export const certificates: Certificate[] = [
  {
    id: 'WB4CTI3FHT5P',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    category: 'Machine Learning & Deep Learning',
    verifyUrl: 'https://coursera.org/verify/WB4CTI3FHT5P',
    imageUrl: '/certificates/WB4CTI3FHT5P.jpg',
    description: 'Verified completion of IBM’s Machine Learning with Python course on Coursera, covering supervised and unsupervised algorithms, classification, regression, clustering, and Scikit-Learn evaluation.',
    skills: ['Machine Learning', 'Python', 'Scikit-Learn', 'Classification', 'Regression', 'Clustering'],
    pdfPath: '/Coursera/Coursera WB4CTI3FHT5P.pdf'
  },
  {
    id: '22M00JV3SZ98',
    title: 'Introduction to Deep Learning & Neural Networks with Keras',
    issuer: 'IBM',
    category: 'Machine Learning & Deep Learning',
    verifyUrl: 'https://coursera.org/verify/22M00JV3SZ98',
    imageUrl: '/certificates/22M00JV3SZ98.jpg',
    description: 'Verified completion of IBM’s Deep Learning & Keras course, covering artificial neural networks, activation functions, backpropagation, and multi-layer perceptron model building.',
    skills: ['Deep Learning', 'Neural Networks', 'Keras', 'TensorFlow', 'Artificial Intelligence'],
    pdfPath: '/Coursera/Intru_Deap_learning.pdf'
  },
  {
    id: 'S6GPUQ3LSXE5',
    title: 'ML Model Development and Tracking: Hands-on Guide',
    issuer: 'KodeKloud',
    category: 'MLOps & Model Tracking',
    verifyUrl: 'https://coursera.org/verify/S6GPUQ3LSXE5',
    imageUrl: '/certificates/S6GPUQ3LSXE5.jpg',
    description: 'Verified completion of KodeKloud’s MLOps Model Tracking course, covering machine learning experiment logging, model versioning, artifact registration, and production model lifecycle management.',
    skills: ['MLOps', 'Model Tracking', 'MLflow', 'Experiment Logging', 'Model Lifecycle'],
    pdfPath: '/Coursera/Coursera S6GPUQ3LSXE5 traking ml model.pdf'
  },
  {
    id: 'HQC516DPB9JK',
    title: 'Data Engineering Essentials',
    issuer: 'KodeKloud',
    category: 'Data Engineering & SQL',
    verifyUrl: 'https://coursera.org/verify/HQC516DPB9JK',
    imageUrl: '/certificates/HQC516DPB9JK.jpg',
    description: 'Verified completion of KodeKloud’s Data Engineering Essentials course, covering data pipeline construction, ETL workflows, data validation, and database management.',
    skills: ['Data Engineering', 'ETL Pipelines', 'Data Pipelines', 'Pandera', 'Data Quality'],
    pdfPath: '/Coursera/Coursera HQC516DPB9JK(Data Engineer).pdf'
  },
  {
    id: 'LH6Z63ORZ6CL',
    title: 'Databases and SQL for Data Science with Python',
    issuer: 'IBM',
    category: 'Data Engineering & SQL',
    verifyUrl: 'https://coursera.org/verify/LH6Z63ORZ6CL',
    imageUrl: '/certificates/LH6Z63ORZ6CL.jpg',
    description: 'Verified completion of IBM’s Databases and SQL for Data Science course, mastering relational database queries, joins, aggregations, and Python DB-API integration.',
    skills: ['SQL', 'Relational Databases', 'Python DB-API', 'SQLite', 'Data Analysis'],
    pdfPath: '/Coursera/Coursera LH6Z63ORZ6CL.pdf'
  },
  {
    id: '2eb5bbb0-61eb-4bc8-84e0-abb94ddb76f5',
    title: 'Coursera Labs: Fundamentals of Data Engineering for MLOps',
    issuer: 'KodeKloud',
    category: 'Data Engineering & SQL',
    imageUrl: '/certificates/KK-DATAENG-MLOPS.jpg',
    description: 'KodeKloud course-completion certificate for the Coursera Labs track on data engineering fundamentals for MLOps, completed through hands-on labs.',
    skills: ['Data Engineering', 'MLOps', 'Hands-on Labs'],
    pdfPath: '/Coursera/KodeKloud-Data-Engineering-for-MLOps.pdf',
    date: 'Aug 2026'
  },
  {
    id: '5842e6f5-1ba7-4f88-88b1-a0d974b48a07',
    title: 'Coursera Labs: Model Development & Experiment Tracking for MLOps',
    issuer: 'KodeKloud',
    category: 'MLOps & Model Tracking',
    imageUrl: '/certificates/KK-MODELDEV-MLOPS.jpg',
    description: 'KodeKloud course-completion certificate for the Coursera Labs track on model development and experiment tracking for MLOps, completed through hands-on labs.',
    skills: ['MLOps', 'Model Development', 'Experiment Tracking', 'Hands-on Labs'],
    pdfPath: '/Coursera/KodeKloud-Model-Development-Tracking-MLOps.pdf',
    date: 'Aug 2026'
  }
]
