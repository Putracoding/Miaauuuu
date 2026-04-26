export type Category = 'hati' | 'kehidupan' | 'motivasi';

export interface Poem {
  id: string;
  title: string;
  author: string;
  content: string;
  category: Category;
  imageUrl: string;
}
