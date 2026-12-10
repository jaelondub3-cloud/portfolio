// Jaelon Williams

class CellPhones {
    var brand: String = ""
    var model: String = ""
    var price: String = ""
}

fun main() {
    val cellPhone1 = CellPhones()
    cellPhone1.brand = "Motorola"
    cellPhone1.model = "Moto G84 5G"
    cellPhone1.price = "$1,100"

    val cellPhone2 = CellPhones()
    cellPhone2.brand = "Apple"
    cellPhone2.model = "iPhone 17 Pro"
    cellPhone2.price = "$1,300"

    println(cellPhone1.brand)
    println(cellPhone1.model)
    println(cellPhone1.price)
    println(cellPhone2.brand)
    println(cellPhone2.model)
    println(cellPhone2.price)
}
