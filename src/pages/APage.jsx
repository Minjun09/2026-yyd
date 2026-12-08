import { Link } from 'react-router-dom'

export default function APage() {
    retuen (
        <div>
            <h1 class="text-3xl font-bold underline">
                Hello world!
            </h1>
            AAA
            <a href="/">counter</a>
            <br />
            <Link to='/'>counter</Link>
        </div>
    )
}