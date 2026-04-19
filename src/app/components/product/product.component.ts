import { Component, ElementRef, ViewChild } from "@angular/core";

@Component ({
    selector : 'app-product',
    templateUrl : './product.component.html',
    styleUrls : ['./product.component.scss']

})
export class productComponent {
title :string = "Rajesh";
userId: string = '123';

testHTML : string = `<p>Lorem ipsum dolor sit amet.</p>`;

userName : string = ' I am Rajesh';
imgSrc = `https://img.freepik.com/free-photo/courage-man-jump-through-gap-hill-business-concept-idea_1323-262.jpg?semt=ais_hybrid&w=740&q=80`


onSearch(eve:Event){
let val = (eve.target as HTMLInputElement).value
console.log(val)
}
// ========== OR =============//


onSearch1(ele:HTMLInputElement){
    let val1 = ele.value;
 console.log(`The search Product is ${val1}`);
 ele.value = ''; // it is remain input is empty
}

@ViewChild('productName')
pn! : ElementRef

onSearch2(){
    console.log(this.pn.nativeElement.value);
    this.pn.nativeElement.value = '';
}
}