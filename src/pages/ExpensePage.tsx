import {useParams} from "react-router-dom";

function ExpensePage() {
    const params = useParams<{ expenseId: string}>();
    console.log(params);
    return (
        <div>
            <h1>An expense with id {params.expenseId}.</h1>
        </div>
    );
}

export default ExpensePage;
