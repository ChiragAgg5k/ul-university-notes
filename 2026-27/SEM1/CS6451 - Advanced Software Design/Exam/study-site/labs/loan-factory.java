import java.time.LocalDate;
import static java.time.LocalDate.of;

public class Main {
    public static void main(String[] args) {
        LocalDate maturity = of(2030, 1, 1);
        LocalDate expiry = of(2028, 1, 1);

        Loan term = Loan.LoanFactory.createTermLoan(1000, 2, maturity);
        Loan revolver = Loan.LoanFactory.createRevolver(1000, 200, 2, expiry);
        Loan rctl = Loan.LoanFactory.createRCTL(1000, 200, 2, maturity, expiry);

        for (Loan loan : new Loan[] {term, revolver, rctl}) {
            System.out.println(loan.strategyName());
        }
    }
}

class Loan {
    private final CapitalStrategy strategy;
    private final double commitment, outstanding;
    private final int risk;
    private final LocalDate maturity, expiry;

    private Loan(CapitalStrategy strategy, double commitment,
                 double outstanding, int risk, LocalDate maturity, LocalDate expiry) {
        this.strategy = strategy;
        this.commitment = commitment;
        this.outstanding = outstanding;
        this.risk = risk;
        this.maturity = maturity;
        this.expiry = expiry;
    }

    String strategyName() {
        return strategy.getClass().getSimpleName();
    }

    // Nesting lets the factory call Loan's private constructor.
    public static class LoanFactory {
        public static Loan createTermLoan(double amount, int risk, LocalDate maturity) {
            return new Loan(new CapitalStrategyTermLoan(),
                amount, 0, risk, maturity, null);
        }

        public static Loan createRevolver(double amount, double balance,
                                          int risk, LocalDate expiry) {
            return new Loan(new CapitalStrategyRevolver(),
                amount, balance, risk, null, expiry);
        }

        public static Loan createRCTL(double amount, double balance, int risk,
                                      LocalDate maturity, LocalDate expiry) {
            return new Loan(new CapitalStrategyRCTL(),
                amount, balance, risk, maturity, expiry);
        }
    }
}

abstract class CapitalStrategy {}
class CapitalStrategyTermLoan extends CapitalStrategy {}
class CapitalStrategyRevolver extends CapitalStrategy {}
class CapitalStrategyRCTL extends CapitalStrategy {}
