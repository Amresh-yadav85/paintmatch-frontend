export async function initiatePayment({
    amount,
    name,
    email,
    phone,
    description,
    onSuccess,
    onFailure,
}: {
    amount: number
    name: string
    email: string
    phone: string
    description: string
    onSuccess: (paymentId: string) => void
    onFailure: (error: any) => void
}) {
    try {
        // Step 1 — Create order from backend
        const token = localStorage.getItem('token')

        const orderRes = await fetch('http://localhost:5001/api/payments/create-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ amount, quote_id: 1 })
        })

        const orderData = await orderRes.json()

        if (!orderRes.ok) {
            onFailure(orderData.error)
            return
        }

        // Step 2 — Open Razorpay popup
        const options = {
            key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
            amount: orderData.amount,
            currency: orderData.currency,
            name: 'PaintMatch',
            description: description,
            order_id: orderData.order_id,
            prefill: {
                name: name,
                email: email,
                contact: phone,
            },
            theme: {
                color: '#C45B2A'
            },
            handler: async function (response: any) {
                // Step 3 — Verify payment
                const verifyRes = await fetch('http://localhost:5001/api/payments/verify', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature,
                        quote_id: 1
                    })
                })

                const verifyData = await verifyRes.json()

                if (verifyRes.ok) {
                    onSuccess(response.razorpay_payment_id)
                } else {
                    onFailure(verifyData.error)
                }
            },
            modal: {
                ondismiss: function () {
                    onFailure('Payment cancelled by user')
                }
            }
        }

        // Open Razorpay
        const rzp = new (window as any).Razorpay(options)
        rzp.open()

    } catch (err) {
        onFailure('Something went wrong. Please try again.')
    }
}