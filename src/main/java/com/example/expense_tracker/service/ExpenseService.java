package com.example.expense_tracker.service;

import com.example.expense_tracker.exception.ResourceNotFoundException;
import com.example.expense_tracker.dto.ExpenseDTO;
import com.example.expense_tracker.entity.Expense;
import com.example.expense_tracker.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    //constructor injection
    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }


    //1. Get All Expenses
    public List<ExpenseDTO> getAllExpenses(){

        List<Expense> expenses = expenseRepository.findAll();

        List<ExpenseDTO> expenseDTOs = new ArrayList<>();

        for (Expense expense : expenses) {
            expenseDTOs.add(mapToDTO(expense));
        }
        return expenseDTOs;
    }

    //2. Get expense by ID
    public ExpenseDTO getExpenseById(Long id){

        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Expense not found with ID:"+ id));

        return mapToDTO(expense);
    }

    //3. Create expense
    public ExpenseDTO createExpense(ExpenseDTO expenseDTO){
        Expense expense = mapToEntity(expenseDTO);

        Expense savedExpense = expenseRepository.save(expense);

        return mapToDTO(savedExpense);
    }

    //4. Update expense
    public ExpenseDTO updateExpense(Long id , ExpenseDTO expenseDTO){

        Expense existingExpense = expenseRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Expense not found with ID:"+id));

        existingExpense.setTitle(expenseDTO.getTitle());
        existingExpense.setAmount(expenseDTO.getAmount());
        existingExpense.setCategory(expenseDTO.getCategory());

        Expense updateExpense = expenseRepository.save(existingExpense);

        return mapToDTO(updateExpense);
    }

    // 5. Delete Expense
    public void deleteExpense(Long id){

        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Expense not found with ID:"+id));

        expenseRepository.delete(expense);
    }



    private ExpenseDTO mapToDTO(Expense expense){
        ExpenseDTO dto = new ExpenseDTO();

        dto.setId(expense.getId());
        dto.setTitle(expense.getTitle());
        dto.setAmount(expense.getAmount());
        dto.setCategory(expense.getCategory());

        return dto;
    }

    private Expense mapToEntity(ExpenseDTO dto){

        Expense expense = new Expense();

        expense.setId(dto.getId());
        expense.setTitle(dto.getTitle());
        expense.setAmount(dto.getAmount());
        expense.setCategory(dto.getCategory());

        return expense;
    }
}
