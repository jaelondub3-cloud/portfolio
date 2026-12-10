// Jaelon Williams
// December 9, 2026

fun main() {
    print("Enter your name: ")
    val name = readlnOrNull() ?: return

    println("Hello $name, enter your desired number of half-pyramid levels.")
    var levels: Int
    while (true) {
        print("(Must be a positive integer!> ")
        val input = readlnOrNull() ?: return
        val number = input.toIntOrNull()
        if (number != null && number > 0) {
            levels = number
            break
        } else {
            println("Please enter a positive integer.")
        }
    }

    println("$name, Awesome! Let's make your half-pyramid.")
    println("See the following half-pyramid levels:")
    for (row in 1..levels) {
        for (column in 1..row) {
            if (column > 1) {
                print(" ")
            }
            print("*")
        }
        println()
    }
}
