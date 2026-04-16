import { NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule, FormControl } from '@angular/forms';


export class AjouterModule { }

@Component({
	selector: 'app-ajouter',
	standalone: true,
	imports: [FormsModule, ReactiveFormsModule],
	templateUrl: './ajouter.component.html',
	styleUrl: './ajouter.component.css'
})
export class AjouterComponent implements OnInit {

	titleToAdd = new FormControl('');
	priceToAdd = new FormControl('');

	constructor() { }

	ngOnInit(): void {
	}

	onSubmit(form: NgForm) {
		const newTitle = this.titleToAdd.value;
		const newPrice = this.priceToAdd.value;
		console.log(`Adding new item: ${newTitle} with price ${newPrice}`);

	}
}
