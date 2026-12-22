//union type
// It restricts category values to these four valid options. TypeScript will catch spelling mistakes and invalid category names.
export type ProductCategory =
  | 'electronics'
  | 'fashion'
  | 'home'
  | 'books';

export type Product = {
id : number,
title: string,
image: string,
price : number,
rating : number,
category: ProductCategory;
}

