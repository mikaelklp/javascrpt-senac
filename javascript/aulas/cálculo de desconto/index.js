let total = 1000;

let desconto = 0
if (total > 500) {
     desconto = total * 0.2
} else if (total >= 200) {
     desconto = total * 0.1
}else if (total < 200) {
     desconto = total * 0.05
}

let valorfinal = total - desconto

console.log("o desconto foi de " + desconto)
console.log("o valor final foi de " + total)
