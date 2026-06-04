export interface IProduct {
    pName: string;
    Pdetail: string;
    pStatus: Ienumproduct;
    pId: string;
}

export enum Ienumproduct {
    Inprogress = 'InProgress',
    Dispatch = 'Dispatch',
    Delivered = 'Delivered'
}

export interface Ires<T> {
    msg: string;
    data: T;
}