export const movingBudgetPresets = {
  room: { rent: 550, deposit: 1200, setup: 350, monthly: 300, temporary: 0, rentPayments: 1, livingMonths: 1, buffer: 400 },
  flat: { rent: 850, deposit: 1950, setup: 550, monthly: 420, temporary: 400, rentPayments: 2, livingMonths: 2, buffer: 500 },
};

export type MovingBudgetInputs = typeof movingBudgetPresets.room;

export function calculateMovingBudget(input: MovingBudgetInputs, installments: boolean) {
  const cents = (euros: number) => Math.round(euros * 100);
  const deposit = cents(input.deposit);
  const installment = Math.round(deposit / 3);
  const installmentsDue = Math.min(input.rentPayments, 3);
  const depositDue = input.rentPayments === 0 ? 0
    : installments && installmentsDue < 3 ? installment * installmentsDue : deposit;
  const rentDue = cents(input.rent) * input.rentPayments;
  const livingCosts = cents(input.monthly) * input.livingMonths;
  const oneOffCosts = cents(input.setup) + cents(input.temporary);
  const beforeIncome = depositDue + rentDue + livingCosts + oneOffCosts;

  return {
    beforeIncome: beforeIncome / 100,
    savingsTarget: (beforeIncome + cents(input.buffer)) / 100,
    remainingDeposit: (deposit - depositDue) / 100,
    rentDue: rentDue / 100,
    depositDue: depositDue / 100,
    livingCosts: livingCosts / 100,
    oneOffCosts: oneOffCosts / 100,
  };
}
