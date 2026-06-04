import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ienumproduct, IProduct } from '../../models/product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  @ViewChild('ProductForm') ProductForm!: NgForm;

  constructor(
    private productService: ProductService,
    private snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
  }

  newstudentsubmit() {

    if (this.ProductForm.valid) {

      let newItem: IProduct = {
        ...this.ProductForm.value,
        pId: Date.now().toString(),
        pStatus: Ienumproduct.Inprogress
      };

      this.productService.addNewItem(newItem)
        .subscribe({
          next: (res) => {
            this.ProductForm.reset();
            this.snackbar.openSnackBar(res.msg);
          },
          error: () => {
            this.snackbar.openSnackBar('Something went wrong');
          }
        });
    }
  }
}