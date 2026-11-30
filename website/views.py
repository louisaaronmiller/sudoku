from flask import Blueprint
from flask import render_template
from solver.grid import getPuzzle, Grid

from flask import request


views = Blueprint('views', __name__)

@views.route('/')
def home():
    print("Home route executed")
    return render_template("home.html")


@views.route('/sudoku/<difficulty>')
def sudokupage(difficulty):
    randomPuzzle, actualPuzzle, actual_grid_object = getPuzzle(difficulty)

    @views.route('/move', methods = ['POST'])
    def move():
        move = request.get_data(as_text = True) # retrieves body of request

        row, col, num = move.split('-')
        row, col, num = int(row), int(col), int(num)

        if actual_grid_object.Grid.addNumber(row,col,num):
            return "correct"
        else:
            return "incorrect"

        



    return render_template("sudoku.html", difficulty=difficulty,
                            randomPuzzle= randomPuzzle,
                            actualPuzzle = actualPuzzle)

@views.route('/solver')
def solverpage():

    return render_template("explain.html")

@views.route('/how-to-play')
def htppage():

    return render_template("htp.html")
