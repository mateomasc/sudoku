const chai = require('chai');
const assert = chai.assert;

const Solver = require('../controllers/sudoku-solver.js');
let solver;

suite('Unit Tests', () => {
  
  suiteSetup(() => {
    solver = new Solver();
  });

  const validPuzzle = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';
  const solvedPuzzle = '135762984946381257728459613694517832812936745357824196473298561581673429269145378';

  // Test 1: Logic handles a valid puzzle string of 81 characters
  test('Logic handles a valid puzzle string of 81 characters', (done) => {
    const result = solver.validate(validPuzzle);
    assert.property(result, 'valid');
    assert.isTrue(result.valid);
    done();
  });

  // Test 2: Logic handles a puzzle string with invalid characters (not 1-9 or .)
  test('Logic handles a puzzle string with invalid characters (not 1-9 or .)', (done) => {
    const invalidPuzzle = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.3X.';
    const result = solver.validate(invalidPuzzle);
    assert.property(result, 'error');
    assert.equal(result.error, 'Invalid characters in puzzle');
    done();
  });

  // Test 3: Logic handles a puzzle string that is not 81 characters in length
  test('Logic handles a puzzle string that is not 81 characters in length', (done) => {
    const shortPuzzle = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.3';
    const result = solver.validate(shortPuzzle);
    assert.property(result, 'error');
    assert.equal(result.error, 'Expected puzzle to be 81 characters long');
    done();
  });

  // Test 4: Logic handles a valid row placement
  test('Logic handles a valid row placement', (done) => {
    const row = 0;
    const column = 1;
    const value = '3';
    const result = solver.checkRowPlacement(validPuzzle, row, column, value);
    assert.isTrue(result);
    done();
  });

  // Test 5: Logic handles an invalid row placement
  test('Logic handles an invalid row placement', (done) => {
    const row = 0;
    const column = 1;
    const value = '1'; // 1 already exists in row 0
    const result = solver.checkRowPlacement(validPuzzle, row, column, value);
    assert.isFalse(result);
    done();
  });

  // Test 6: Logic handles a valid column placement
  test('Logic handles a valid column placement', (done) => {
    const row = 0;
    const column = 1;
    const value = '3';
    const result = solver.checkColPlacement(validPuzzle, row, column, value);
    assert.isTrue(result);
    done();
  });

  // Test 7: Logic handles an invalid column placement
  test('Logic handles an invalid column placement', (done) => {
    const row = 0;
    const column = 1;
    const value = '6'; // 6 already exists in column 1
    const result = solver.checkColPlacement(validPuzzle, row, column, value);
    assert.isFalse(result);
    done();
  });

  // Test 8: Logic handles a valid region (3x3 grid) placement
  test('Logic handles a valid region (3x3 grid) placement', (done) => {
    const row = 0;
    const column = 1;
    const value = '3';
    const result = solver.checkRegionPlacement(validPuzzle, row, column, value);
    assert.isTrue(result);
    done();
  });

  // Test 9: Logic handles an invalid region (3x3 grid) placement
  test('Logic handles an invalid region (3x3 grid) placement', (done) => {
    const row = 0;
    const column = 1;
    const value = '1'; // 1 already exists in the top-left region
    const result = solver.checkRegionPlacement(validPuzzle, row, column, value);
    assert.isFalse(result);
    done();
  });

  // Test 10: Valid puzzle strings pass the solver
  test('Valid puzzle strings pass the solver', (done) => {
    const result = solver.solve(validPuzzle);
    assert.property(result, 'solution');
    assert.equal(result.solution, solvedPuzzle);
    done();
  });

  // Test 11: Invalid puzzle strings fail the solver
  test('Invalid puzzle strings fail the solver', (done) => {
    const invalidPuzzle = '115..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';
    const result = solver.solve(invalidPuzzle);
    assert.property(result, 'error');
    assert.equal(result.error, 'Puzzle cannot be solved');
    done();
  });

  // Test 12: Solver returns the expected solution for an incomplete puzzle
  test('Solver returns the expected solution for an incomplete puzzle', (done) => {
    const result = solver.solve(validPuzzle);
    assert.property(result, 'solution');
    assert.isString(result.solution);
    assert.equal(result.solution.length, 81);
    assert.equal(result.solution, solvedPuzzle);
    done();
  });

});
