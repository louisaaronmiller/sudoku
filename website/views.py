from flask import Blueprint
from flask import render_template
from solver.grid import getPuzzle


views = Blueprint('views', __name__)

@views.route('/')
def home():
    print("Home route executed")
    return render_template("home.html")


@views.route('/sudoku/<difficulty>')
def sudokupage(difficulty):
    randomPuzzle, actualPuzzle = getPuzzle(difficulty)

    return render_template("sudoku.html", difficulty=difficulty,
                            randomPuzzle= randomPuzzle,
                            actualPuzzle = actualPuzzle)

@views.route('/solver')
def solverpage():

    return render_template("explain.html")

@views.route('/how-to-play')
def htppage():

    return render_template("htp.html")
