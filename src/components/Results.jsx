import { calculateInvestmentResults, formatter } from "../util/investment";

export default function Results({userInputvalue}){
    const annualData = calculateInvestmentResults(userInputvalue);
    console.log("*******", annualData);
    const initialInvestment = annualData[0].valueEndOfYear - annualData[0].interest - annualData[0].annualInvestment;
    return(
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interesr (Year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {annualData.map((i) => {
                    const totalInterest = i.valueEndOfYear - i.annualInvestment * i.year - initialInvestment;
                    const totalAmountInvested = i.valueEndOfYear - totalInterest;
                    return <tr key={i.year}>
                        <td>{i.year}</td>
                        <td>{formatter.format(i.valueEndOfYear)}</td>
                        <td>{formatter.format(i.interest)}</td>
                        <td>{formatter.format(totalInterest)}</td>
                        <td>{formatter.format(totalAmountInvested)}</td>
                    </tr>;
                })}
            </tbody>

        </table>
    );
}