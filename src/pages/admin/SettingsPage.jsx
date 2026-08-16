import React from 'react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';

const SettingsPage = () => {
  const { showToast } = useToast();

  const handleSave = (e) => {
    e.preventDefault();
    showToast('ERP System Settings updated', 'success');
  };

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="bg-white p-4 rounded border border-slate-200 shadow-xs">
        <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">System Configuration Settings</h2>
        <p className="text-2xs text-slate-500">Business details, GST tax rates, credit terms and invoice printing defaults</p>
      </div>

      <form onSubmit={handleSave} className="erp-card space-y-4">
        <Input label="Company / Business Legal Name" defaultValue="Ravi Sales Agency Pvt Ltd" />
        <Input label="GSTIN Number" defaultValue="24AAAAA0000A1Z5" />
        <Input label="Default Tax Rate (%)" defaultValue="5" />
        <Input label="Standard Credit Period (Days)" defaultValue="15" />
        <Input label="Support Helpline Contact" defaultValue="+91 98765 00000" />

        <div className="pt-2">
          <Button type="submit" variant="primary">
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
