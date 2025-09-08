let nomedoheroi = "Batman";
let experienciaxp = 6000;
let nivel;

if (experienciaxp <=1000) {
    nivel = "ferro";
} else if (experienciaxp <=2000) {
    nivel ="bronze";

} else if (experienciaxp <=3000) {
nivel = "prata";
}
   

else if (experienciaxp <+4000) {
    nivel ="ouro";
}
else if (experienciaxp <=5000) {
    nivel = "platina";
}
else if (experienciaxp <=6000) {
    nivel = "ascendente";

}

else {
    nivel = "imortal"
}

console.log( "o herói de nome + {nomedoheroi} + está no nivel + {ascendente} ")