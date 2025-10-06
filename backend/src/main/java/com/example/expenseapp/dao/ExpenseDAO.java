package com.example.expenseapp.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.example.expenseapp.dto.ExpenseDTO;
import com.example.expenseapp.repository.ExpenseRepository;

@Repository
public class ExpenseDAO {

	private final ExpenseRepository expenseRepository;

	public ExpenseDAO(ExpenseRepository expenseRepository) {
		this.expenseRepository = expenseRepository;
	}

	public ExpenseDTO saveExpense(ExpenseDTO expense) {
		return expenseRepository.save(expense);
	}

	public List<ExpenseDTO> getAllExpenses() {
		return expenseRepository.findAll();
	}

	public ExpenseDTO getExpenseById(Long id) {
		return expenseRepository.findById(id).orElse(null);
	}

	public void deleteExpense(Long id) {
		expenseRepository.deleteById(id);
	}

}
