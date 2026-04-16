import { NgIf, NgStyle, NgClass, UpperCasePipe } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
	selector: 'app-article',
	standalone: true,
	imports: [FormsModule, NgIf, NgStyle, NgClass, UpperCasePipe, RouterLink, RouterModule],
	templateUrl: './article.component.html',
	styleUrl: './article.component.css'
})
export class ArticleComponent {

	//titreArticle: string = "Titre de l'article";
	//prixArticle: number = 12;
	//textAltImg: string = "Titre alternatif de l'image";
	//urlImg: string = "https://placehold.co/400x250";
	totalNbLike: number = 0;

	comment: string = "Ceci est un commntaire";

	@Input() id!: number;
	@Input() titreArticle!: string;
	@Input() prixArticle!: number;
	@Input() description!: string;
	@Input() urlImg!: string;
	@Input() textAltImg!: string;
	@Input() dispo!: boolean;
	@Output() info = new EventEmitter<string>();

	jaime: boolean = true;

	constructor() { }

	ngOnInit(): void { }

	onLike() {

		if (this.jaime === true) {
			this.totalNbLike++;
			this.jaime = false;
		} else {
			this.totalNbLike--;
			this.jaime = true;
		}

		this.info.emit(this.titreArticle);
	}

	getColor() {
		if (this.dispo === true) {
			return 'green'
		} else {
			return 'red'
		}
	}

}
