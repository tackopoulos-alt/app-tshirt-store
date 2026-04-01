export interface menuType{
  name: string
  lien: string
  color?: string
}
export interface TitleComponentProps {
  Subtitle: string;
  Title: string;
  color?: string
}
export interface ListCardsType {
  name: string;
  image: string;
  price: number;
  category: string;
  size: string[];
  pourcent?: number;
}