import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
HttpClient

@Injectable({
	providedIn: 'root'
})
export class DataService {

	/*listeArticles = [
		{
			id: 1,
			titreArticle: "Article 144",
			prixArticle: 80,
			description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.",
			urlImg: "https://placehold.co/400x250",
			textAltImg: "Titre alternatif de l'image",
			dispo: true
		},
		{
			id: 2,
			titreArticle: "Article 2",
			prixArticle: 230,
			description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.",
			urlImg: "https://placehold.co/400x250",
			textAltImg: "Titre alternatif de l'image",
			dispo: false
		},
		{
			id: 3,
			titreArticle: "Article 3",
			prixArticle: 15,
			description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.",
			urlImg: "https://placehold.co/400x250",
			textAltImg: "Titre alternatif de l'image",
			dispo: true
		},
	]*/

	listeArticles: any = [];
	//httpClient!: HttpClient;

	getArticles(id: string) {
		const articles = this.listeArticles.find((a: { id: number; }) => {
			return a.id === parseInt(id);
		});
		return articles;
	}

	constructor(private httpClient: HttpClient) { }

	getListFromServer() {
		return this.httpClient.get<any[]>("https://labonneaffaire-ec69f-default-rtdb.europe-west1.firebasedatabase.app/data.json");
	}
}
