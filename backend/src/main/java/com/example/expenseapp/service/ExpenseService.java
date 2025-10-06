package com.example.expenseapp.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.expenseapp.dao.ExpenseDAO;
import com.example.expenseapp.dto.ExpenseDTO;

@Service
public class ExpenseService {

	private final ExpenseDAO expenseDAO;

	public ExpenseService(ExpenseDAO expenseDAO) {
		this.expenseDAO = expenseDAO;
	}

	public ExpenseDTO addExpense(ExpenseDTO expense) {
		return expenseDAO.saveExpense(expense);
	}

	public List<ExpenseDTO> getExpenses() {
		return expenseDAO.getAllExpenses();
	}
	
	public ExpenseDTO updateExpense(Long id, ExpenseDTO newExpense) {
        ExpenseDTO existing = expenseDAO.getExpenseById(id);
        if (existing != null) {
        	existing.setName(newExpense.getName());
        	existing.setItem(newExpense.getItem());
            existing.setAmount(newExpense.getAmount());
            existing.setDate(newExpense.getDate());
            return expenseDAO.saveExpense(existing);
        }
        return null;
    }

    public void deleteExpense(Long id) {
        expenseDAO.deleteExpense(id);
    }
}
