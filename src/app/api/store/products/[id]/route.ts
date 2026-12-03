import { NextResponse } from "next/server";
import { getProduct } from "@/lib/catalog";

export const GET = async (
    _req: Request,
    context: { params: Promise<{ id: string }> },
) => {
    const { id } = await context.params;
    const product = getProduct(id);
    if (!product) {
        return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
    return NextResponse.json(product);
};
