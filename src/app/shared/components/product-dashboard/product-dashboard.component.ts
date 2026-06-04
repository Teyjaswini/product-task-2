import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../models/product';
import { ProductService } from '../../service/product.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  itemList: Array<IProduct> = [];

  constructor(private productService: ProductService) { }

  ngOnInit(): void {

    this.productService.getItems()
      .subscribe({
        next: data => {
          this.itemList = data;
        },
        error: err => console.log(err)
      });

  }

}