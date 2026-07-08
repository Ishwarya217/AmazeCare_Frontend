import { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { getSystemSettings,
    updateSystemSettings
} from "../../services/systemSettingsService";
import "../../styles/systemSettings.css";
import { toast } from "react-toastify";

const SystemSettings = () => {

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [settings, setSettings] = useState({

        hospitalName: "",

        hospitalEmail: "",

        hospitalPhone: "",

        hospitalAddress: "",

        consultationDuration: 30,

        maxAppointmentsPerDay: 50,

        enableEmailNotification: true,

        enableSMSNotification: false

    });

    useEffect(() => {

        const loadSettings = async () => {

            try {

                setLoading(true);

                const data = await getSystemSettings();

                if (data) {
                    setSettings(data);
                }

            } catch (err) {

                console.error(err);
                toast.error("Unable to load system settings.");

            } finally {

                setLoading(false);

            }

        };

        loadSettings();

    }, []);
    const handleChange = (e) => {

        const { name, value } = e.target;

        setSettings(prev => ({

            ...prev,

            [name]: value

        }));

    };

    const handleCheckbox = (e) => {

        const { name, checked } = e.target;

        setSettings(prev => ({

            ...prev,

            [name]: checked

        }));

    };

    const handleSave = async () => {

        

        if (!settings.hospitalName.trim()) {

            toast.warning(
                "Hospital name is required."
            );

            return;

        }

        if (!settings.hospitalEmail.trim()) {

            toast.warning(
                "Hospital email is required."
            );

            return;

        }

        if (!settings.hospitalPhone.trim()) {

            toast.warning(
                "Hospital phone is required."
            );

            return;

        }

        try {

            setSaving(true);

            await updateSystemSettings(settings);

            toast.success(
                "System settings updated successfully."
            );

        }

        catch (err) {

            console.error(err);

            toast.error(
                "Unable to update settings."
            );

        }

        finally {

            setSaving(false);

        }

    };

    if (loading) {

        return (

            <AdminLayout>

                <div className="settings-loading">

                    Loading settings...

                </div>

            </AdminLayout>

        );

    }

    return (

        <AdminLayout>

            <div className="system-settings-page">

                <div className="system-settings-header">

                    <h2>

                        System Settings

                    </h2>
           

                </div>

                

                {/* Hospital Information */}

                <div className="settings-card">

                    <h3>

                        Hospital Information

                    </h3>

                    <div className="settings-grid">

                        <div className="settings-group">

                            <label>

                                Hospital Name

                            </label>

                            <input

                                type="text"

                                name="hospitalName"

                                value={settings.hospitalName}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="settings-group">

                            <label>

                                Hospital Email

                            </label>

                            <input

                                type="email"

                                name="hospitalEmail"

                                value={settings.hospitalEmail}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="settings-group">

                            <label>

                                Hospital Phone

                            </label>

                            <input

                                type="text"

                                name="hospitalPhone"

                                value={settings.hospitalPhone}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="settings-group">

                            <label>

                                Hospital Address

                            </label>

                            <input

                                type="text"

                                name="hospitalAddress"

                                value={settings.hospitalAddress}

                                onChange={handleChange}

                            />

                        </div>

                    </div>

                </div>

                {/* Appointment Settings */}

                <div className="settings-card">

                    <h3>

                        Appointment Settings

                    </h3>

                    <div className="settings-grid">

                        <div className="settings-group">

                            <label>

                                Consultation Duration
                                (Minutes)

                            </label>

                            <input

                                type="number"

                                name="consultationDuration"

                                value={settings.consultationDuration}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="settings-group">

                            <label>

                                Maximum Appointments
                                Per Day

                            </label>

                            <input

                                type="number"

                                name="maxAppointmentsPerDay"

                                value={settings.maxAppointmentsPerDay}

                                onChange={handleChange}

                            />

                        </div>

                    </div>

                </div>

                {/* Notification Settings */}

                <div className="settings-card">

                    <h3>

                        Notification Settings

                    </h3>

                    <div className="settings-checkbox">

                        <label>

                            <input

                                type="checkbox"

                                name="enableEmailNotification"

                                checked={
                                    settings.enableEmailNotification
                                }

                                onChange={handleCheckbox}

                            />

                            Enable Email Notifications

                        </label>

                    </div>

                    <div className="settings-checkbox">

                        <label>

                            <input

                                type="checkbox"

                                name="enableSMSNotification"

                                checked={
                                    settings.enableSMSNotification
                                }

                                onChange={handleCheckbox}

                            />

                            Enable SMS Notifications

                        </label>

                    </div>

                </div>

                <div className="settings-footer">

                    <button

                        className="settings-save-btn"

                        onClick={handleSave}

                        disabled={saving}

                    >

                        {

                            saving

                                ? "Saving..."

                                : "Save Changes"

                        }

                    </button>

                </div>

            </div>

        </AdminLayout>

    );

};

export default SystemSettings;