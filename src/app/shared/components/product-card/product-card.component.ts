import { Component, Input, OnInit } from '@angular/core';
import { Ienumproduct, IProduct } from '../../models/product';
import { ProductService } from '../../service/product.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {

  @Input() item!: IProduct;

  StatusEnum = Ienumproduct;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
  }

  onStatusUpdate(itemId: string, currentStatus: Ienumproduct) {
    this.productService.updateItemStatus(itemId, currentStatus);
  }

}