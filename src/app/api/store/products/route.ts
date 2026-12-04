import { NextResponse } from "next/server";
import { getProducts } from "@/lib/catalog";

export const GET = async (req: Request) => {
    const params = new URL(req.url).searchParams;
    const products = getProducts({
        category: params.get("category"),
        perPage: Number(params.get("per_page") ?? 100),
        page: Number(params.get("page") ?? 1),
    });
    return NextResponse.json(products);
};
