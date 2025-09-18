import CreateMasspayForm from "./CreateMasspayForm";

export default function EditAccount({ createAccount, setCreateAccount,data }: any) {
  return (
    <>
      <CreateMasspayForm
        createAccount={createAccount}
        setCreateAccount={setCreateAccount}
        data={data}

      />
    </>
  );
}
