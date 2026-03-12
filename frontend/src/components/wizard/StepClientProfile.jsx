import React from 'react';
import { useForm } from 'react-hook-form';
import useDiscoveryStore from '../../store/discoveryStore';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Card from '../ui/Card';

const industryOptions = [
    { value: 'Technology', label: 'Technology' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Logistics', label: 'Logistics' },
    { value: 'Retail', label: 'Retail' },
    { value: 'Manufacturing', label: 'Manufacturing' },
    { value: 'Legal', label: 'Legal' },
    { value: 'Real Estate', label: 'Real Estate' },
    { value: 'Education', label: 'Education' },
    { value: 'Hospitality', label: 'Hospitality' },
    { value: 'Other', label: 'Other' },
];

const sizeOptions = [
    { value: '1–10', label: '1–10' },
    { value: '11–50', label: '11–50' },
    { value: '51–200', label: '51–200' },
    { value: '201–500', label: '201–500' },
    { value: '500+', label: '500+' },
];

export default function StepClientProfile() {
    const client = useDiscoveryStore((s) => s.client);
    const setClient = useDiscoveryStore((s) => s.setClient);

    const {
        register,
        formState: { errors },
    } = useForm({
        defaultValues: client,
        mode: 'onChange',
    });

    const handleChange = (field) => (e) => {
        setClient({ [field]: e.target.value });
    };

    return (
        <div className="animate-fade-up">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary mb-1.5">Client Profile</h2>
                <p className="text-secondary text-sm">
                    Enter the basic information about the client organization.
                </p>
            </div>

            <Card hover={false}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    <Input
                        label="Company Name *"
                        {...register('name', { required: 'Company name is required' })}
                        value={client.name}
                        onChange={handleChange('name')}
                        error={errors.name?.message}
                        placeholder="Enter company name"
                    />

                    <Select
                        label="Industry *"
                        {...register('industry', { required: 'Industry is required' })}
                        value={client.industry}
                        onChange={handleChange('industry')}
                        options={industryOptions}
                        error={errors.industry?.message}
                    />

                    <Select
                        label="Company Size *"
                        {...register('size', { required: 'Company size is required' })}
                        value={client.size}
                        onChange={handleChange('size')}
                        options={sizeOptions}
                        error={errors.size?.message}
                    />

                    <Input
                        label="Contact Name"
                        value={client.contactName}
                        onChange={handleChange('contactName')}
                        placeholder="Primary contact name"
                    />

                    <Input
                        label="Contact Email"
                        type="email"
                        {...register('contactEmail', {
                            pattern: {
                                value: /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Enter a valid email address',
                            },
                        })}
                        value={client.contactEmail}
                        onChange={handleChange('contactEmail')}
                        error={errors.contactEmail?.message}
                        placeholder="contact@company.com"
                    />

                    <Input
                        label="Session Date"
                        type="date"
                        value={client.sessionDate}
                        onChange={handleChange('sessionDate')}
                    />
                </div>
            </Card>
        </div>
    );
}
