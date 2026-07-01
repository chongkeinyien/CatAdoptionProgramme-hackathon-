class Cat {
  constructor(name,age,gender,breed){
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.breed = breed;
  }
}

let adoptedCatList = []

function adopt(){
  const nameInput = document.getElementById("name")
  const name = nameInput.value
  const ageInput = document.getElementById("age")
  const age = parseInt(ageInput.value)
  const genderInput = document.getElementById("gender")
  const gender = genderInput.value
  const breedInput = document.getElementById("breed")
  const breed = breedInput.value
  const newCat = new Cat(name,age,gender,breed)
  adoptedCatList.push(newCat)
  showAdoptedCatList()
}

function showAdoptedCatList(){
  const AdoptedCatInTable = document.getElementById("adoptedCat").tBodies[0]
  AdoptedCatInTable.innerHTML = ""
  for (const cat of adoptedCatList){
    const row =document.createElement("tr")
    row.innerHTML = `
    <td>${cat.name}</td>
    <td>${cat.age}</td>
    <td>${cat.gender}</td>
    <td>${cat.breed}</td>`
    AdoptedCatInTable.append(row)
  }
  
}
