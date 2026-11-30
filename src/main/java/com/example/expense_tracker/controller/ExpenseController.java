package com.example.expense_tracker.controller;

import com.example.expense_tracker.dto.ExpenseDTO;
import com.example.expense_tracker.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    //1.Get all expenses
    @GetMapping
    public ResponseEntity<List<ExpenseDTO>> getAllExpenses(){
            List<ExpenseDTO> expenses = expenseService.getAllExpenses();

            return ResponseEntity.ok(expenses);
    }

    //2. Get expenses by ID
    @GetMapping("/{id}")
    public ResponseEntity<ExpenseDTO> getExpenseById(@PathVariable Long id){
        ExpenseDTO expenseDTO = expenseService.getExpenseById(id);
        return ResponseEntity.ok(expenseDTO);
    }

    //3. Create an Expense
    @PostMapping
    public ResponseEntity<ExpenseDTO> createExpense( @Valid @RequestBody ExpenseDTO expenseDTO){

        ExpenseDTO savedExpense = expenseService.createExpense(expenseDTO);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedExpense);
    }

    //4. Update Expense
    @PutMapping("/{id}")
    public ResponseEntity<ExpenseDTO> updateExpense(@PathVariable Long id , @Valid  @RequestBody ExpenseDTO expenseDTO){
        ExpenseDTO updateExpense = expenseService.updateExpense(id , expenseDTO);
        return ResponseEntity.ok(updateExpense);
    }

    //5. Delete Expense
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id){
        expenseService.deleteExpense(id);
        return ResponseEntity.noContent().build();
    }

}
