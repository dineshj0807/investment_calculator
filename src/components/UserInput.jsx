export default function UserInput({userInputvalue, onChange}){
    return(
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label htmlFor="initial_investment">Initial Investment</label>
                    <input type="number" id="initial_investment" value={userInputvalue.initialInvestment}
                        onChange={(event) => onChange('initialInvestment', event.target.value)} required />
                </p>
                <p>
                    <label htmlFor="annual_investment">Annual Investment</label>
                    <input type="number" id="annual_investment" value={userInputvalue.annualInvestment}
                        onChange={(event) => onChange('annualInvestment', event.target.value)} required />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label htmlFor="expected_return">Expected Return</label>
                    <input type="number" id="expected_return" value={userInputvalue.expectedReturn}
                        onChange={(event) => onChange('expectedReturn', event.target.value)} required  />
                </p>
                <p>
                    <label htmlFor="duration">Duration</label>
                    <input type="number" id="duration" value={userInputvalue.duration}
                        onChange={(event) => onChange('duration', event.target.value)} required />
                </p>
            </div>
        </section>
    );
}