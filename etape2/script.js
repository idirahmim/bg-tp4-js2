// Mode strict (slide 51, bonnes pratiques slide 141).
"use strict;"



function doInsertRowTable(num,nom,prenom,points){
// Retrouver un élément HTML par sélecteur CSS avec querySelector (slides 76-78) ; DOM (slides 55-56)
const table= document.querySelector('table tbody');

// Création d'un élément HTML à partir de zéro avec createElement (slide 104)
let row = document.createElement("tr");

// setAttribute : modifier/ajouter un attribut d'un élément (slide 107)
row.setAttribute("class","row");
// Création de plusieurs éléments td (slide 104)
const col1 = document.createElement("td");
const col2 = document.createElement("td");
const col3 = document.createElement("td");
const col4 = document.createElement("td");
const col5 = document.createElement("td");
// innerText : modifier le contenu textuel d'un élément (slides 90-91)
col1.innerText = num;
col2.innerText = nom;
col3.innerText = prenom;
col4.innerText = points;
// Création d'un élément input (slide 104) et définition de son type avec setAttribute (slide 107)
const chkbx = document.createElement("input")
chkbx.setAttribute("type","checkbox");
// appendChild : ajouter un élément enfant à la fin (slides 103-104)
col5.appendChild(chkbx);

// Attribut class défini avec setAttribute (slide 107)
col1.setAttribute("class","col_number");
col2.setAttribute("class","col_text");
col3.setAttribute("class","col_text");
col4.setAttribute("class","col_number");
col5.setAttribute("class","col_chkbox");
// append : ajouter plusieurs éléments à la fin, méthode plus simple (slides 97-98)
row.append(col1,col2,col3,col4,col5);
// Insertion dans le DOM de la ligne créée (slides 103-104)
table.appendChild(row);

}

