'use client'

import * as z from "zod"

import React, { useState } from "react";
import axios from "axios";
import { useStoreModal } from "@/hooks/use-store-modal"
import Modal from "../ui/modal"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import toast from "react-hot-toast";


// form schema validation
const formSchema = z.object({
    name: z.string().min(1).max(255)
});

export const StoreModal = () => {
    const [loading, setLoading] = useState(false);
    const storeModal = useStoreModal();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            setLoading(true);

            const response = await axios.post("/api/stores", values);
            console.log(response.data);
            toast.success("Berhasil membuat toko");
            window.location.assign(`/${response.data.id}`);
        }catch (error) {
            console.log(error);
            
            toast.error("Something went wrong");
        }finally {
            setLoading(false);
            form.reset();
            storeModal.onClose();
        }
        
    };

    return (
        <Modal 
            title="Create Store"
            description="Add a new store to manage products and categories"
            isOpen={storeModal.isOpen} 
            onClose={storeModal.onClose}
        >
            <div className="space-y-4 py-2 pb-4">
                <Form {...form}>
                    {/* ⬇️ Tambahkan handleSubmit */}
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Nama Toko"
                                            {...field}
                                            disabled={loading}
                                        />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                        <div className="pt-6 space-x-2 flex items-center justify-end w-full">
                            <Button type="submit" disabled={loading}>
                                {loading ? "Submitting..." : "Submit"}
                            </Button>
                            {/* ⬇️ Biar tidak ikut submit */}
                            <Button type="button" onClick={storeModal.onClose} variant="outline" disabled={loading}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </Modal>
    )
}
