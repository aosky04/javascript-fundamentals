/*
==================================
======== Values and Variables
==================================
*/

const country = 'Indonesian'
const continent = 'Asia'
let population = 285

console.log(country)
console.log(continent)
console.log(population)

// ===============================

/*
=========================
======== Data Types
=========================
*/

const isIsland = true
let language

console.log(isIsland)
console.log(population)
console.log(country)
console.log(language)

// ======================

/*
==================================
======== let, const, and var
==================================
*/

language = 'Indonesia'
// isIsland = false

// ===============================

/*
==============================
======== Basic Operators
==============================
*/

console.log(population / 2)

population++
console.log(population)

console.log(population > 6)
console.log(population < 33)

let description =
  country + ' is in ' + continent + ', and its ' + population + ' million people speak ' + language

console.log(description)

// ===========================

/*
============================================
======== Strings and Template Literals
============================================
*/

description = `${country} is in ${continent}, and its ${population} million people speak ${language}`
console.log(description)

// =========================================

/*
=================================
======== if-else Statements
=================================
*/

if (population > 33) {
  console.log(`${country}'s population is above average`)
} else {
  console.log(`${country}'s population is ${33 - population} million below average`)
}

// ==============================

/*
===========================================
======== Type Conversion and Coercion
===========================================
*/

console.log('9' - '5') // 4
console.log('19' - '13' + '17') // 617
console.log('19' - '13' + 17) // 23
console.log('123' < 57) // false
console.log(5 + 6 + '4' + 9 - 4 - 2) // 1143

// ========================================

/*
==================================
======== Equality Operators
==================================
*/

// const numNeighbours = prompt('How many neighbour countries does your contry have?')
const numNeighbours = 3

if (Number(numNeighbours) === 1) {
  console.log('Only 1 border!')
} else if (numNeighbours > 1) {
  console.log('More than 1 border')
} else {
  console.log('No borders')
}

// ===============================

/*
==================================
======== Logical Operators
==================================
*/

if (language == 'English' && population < 50 && !isIsland) {
  console.log(`You should live in ${country} :)`)
} else {
  console.log(`${country} does not meet your criteria :(`)
}

// ===============================

/*
==================================
======== The switch Statement
==================================
*/

switch (language) {
  case 'chinese':
  case 'mandarin':
    console.log('MOST number of native speakers!')
    break
  case 'spanish':
    console.log('2nd place in number of native speakers')
    break
  case 'english':
    console.log('3rd place')
    break
  case 'hindi':
    console.log('Number 4')
    break
  case 'arabic':
    console.log('5th most spoken language')
    break
  default:
    console.log('Great language too :D')
}

// ===============================

/*
==================================
======== The Ternary Operator
==================================
*/

console.log(`${country}'s population is ${population > 33 ? 'above' : 'below'} average`)
