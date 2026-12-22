export type PostOffice ={
    Name : string;
    District :string;
    State : string;
    Country : string;
    Pincode : string;
}

//external data type the external api should return data in particular structure

export type PinCodeApiResponse ={
    Message : string;
    Status: string;
    PostOffice : PostOffice[] | null;
}