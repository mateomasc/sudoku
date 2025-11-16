'use strict';

const SudokuSolver = require('../controllers/sudoku-solver.js');

module.exports = function (app) {
  
  let solver = new SudokuSolver();

  app.route('/api/check')
    .post((req, res) => {
      const { puzzle, coordinate, value } = req.body;
      
      // Check for missing required fields
      if (!puzzle || !coordinate || !value) {
        return res.json({ error: 'Required field(s) missing' });
      }
      
      // Validate puzzle
      const validation = solver.validate(puzzle);
      if (!validation.valid) {
        return res.json(validation);
      }
      
      // Validate coordinate format (A-I followed by 1-9)
      if (!/^[A-I][1-9]$/.test(coordinate)) {
        return res.json({ error: 'Invalid coordinate' });
      }
      
      // Validate value (must be 1-9)
      if (!/^[1-9]$/.test(value)) {
        return res.json({ error: 'Invalid value' });
      }
      
      // Convert coordinate to row and column
      const row = coordinate.charCodeAt(0) - 'A'.charCodeAt(0);
      const column = parseInt(coordinate[1]) - 1;
      
      // Check if the position already has this value
      const index = row * 9 + column;
      if (puzzle[index] === value) {
        return res.json({ valid: true });
      }
      
      // Check placements
      const conflicts = [];
      
      if (!solver.checkRowPlacement(puzzle, row, column, value)) {
        conflicts.push('row');
      }
      
      if (!solver.checkColPlacement(puzzle, row, column, value)) {
        conflicts.push('column');
      }
      
      if (!solver.checkRegionPlacement(puzzle, row, column, value)) {
        conflicts.push('region');
      }
      
      if (conflicts.length > 0) {
        return res.json({ valid: false, conflict: conflicts });
      }
      
      return res.json({ valid: true });
    });
    
  app.route('/api/solve')
    .post((req, res) => {
      const { puzzle } = req.body;
      
      if (!puzzle) {
        return res.json({ error: 'Required field missing' });
      }
      
      const result = solver.solve(puzzle);
      return res.json(result);
    });
};
