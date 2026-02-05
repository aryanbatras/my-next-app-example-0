import { useRouter } from "next/router"
export default function Page(){
    const router = useRouter();
    console.log(router);
    const id = router.query.id;
    return (
        <>
        <h1>ID {id}</h1>
        </>
    )
}