import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Ienumproduct, IProduct, Ires } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  itemList: IProduct[] = [
    {
      pName: 'Dell Inspiron 15',
      Pdetail: 'Powerful laptop with Intel i7 processor and 16GB RAM.',
      pStatus: Ienumproduct.Inprogress,
      pId: 'P101'
    },
    {
      pName: 'Sony WH-1000XM5',
      Pdetail: 'Wireless noise-cancelling headphones with premium sound quality.',
      pStatus: Ienumproduct.Dispatch,
      pId: 'P102'
    },
    {
      pName: 'Apple Watch Series 10',
      Pdetail: 'Advanced smartwatch with fitness and health tracking features.',
      pStatus: Ienumproduct.Delivered,
      pId: 'P103'
    }
  ];

  constructor() { }

  getItems(): Observable<IProduct[]> {
    return of(this.itemList);
  }

  updateItemStatus(itemId: string, currentStatus: Ienumproduct) {
    this.itemList.forEach(item => {
      if (item.pId === itemId) {
        item.pStatus = currentStatus;
      }
    });
  }

  addNewItem(item: IProduct): Observable<Ires<IProduct>> {
    this.itemList.push(item);

    return of({
      msg: `${item.pName} has been added successfully !!`,
      data: item
    });
  }
}