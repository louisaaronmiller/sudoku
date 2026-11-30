from flask import Blueprint
from flask import render_template
import solver.grid

from flask import request


views = Blueprint('views', __name__)
actual_grid_object = None

@views.route('/')
def home():
    print("Home route executed")
    return render_template("home.html")


@views.route('/sudoku/<difficulty>')
def sudokupage(difficulty):
    global actual_grid_object


    randomPuzzle, actualPuzzle, actual_grid_object = solver.grid.getPuzzle(difficulty)


    return render_template("sudoku.html", difficulty=difficulty,
                            randomPuzzle= randomPuzzle,
                            actualPuzzle = actualPuzzle)


@views.route('/move', methods = ['POST'])
def move():
    move = request.get_data(as_text = True) # retrieves body of request

    row, col, num = move.split('-')
    row, col, num = int(row), int(col), int(num)

    if actual_grid_object.addNumber(row,col,num):
        return "correct"
    else:
        return "incorrect"

@views.route('/solver')
def solverpage():

    return render_template("explain.html")

@views.route('/how-to-play')
def htppage():

    return render_template("htp.html")
