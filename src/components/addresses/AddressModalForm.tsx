import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import Button from "../common/Button";
import Input from "../common/Input";
import Modal from "../common/Modal";

import type { IAddress, IAddressPayload } from "../../types/address";
import { createAddress, updateAddress } from "../../api/addressApi";
import AddressMap from "./AddressMap";
import { toast } from "react-toastify";

interface IAddressModalFormProps {
  address?: IAddress | null;
  onClose: () => void;
}

type AddressFormValues = Omit<IAddressPayload, "lat" | "lng">;

const getCurrentLocation = (): Promise<{
  lat: number;
  lng: number;
}> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        reject(new Error("Please allow location access to save your address."));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  });
};

const AddressModalForm = ({ onClose, address }: IAddressModalFormProps) => {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (formData: IAddressPayload) =>
      address ? updateAddress(address.id, formData) : createAddress(formData),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["addresses"],
      });

      if (address) {
        toast.success("Address updated successfully!");
      } else {
        toast.success("Address added successfully!");
      }

      onClose();
    },

    onError: () => {
      toast.error("Failed to save address!");
    },
  });

  const [locationError, setLocationError] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  useEffect(() => {
    if (address) {
      setSelectedLocation({
        lat: address.lat,
        lng: address.lng,
      });
    } else {
      setSelectedLocation(null);
    }
  }, [address]);

  const handleGetCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setSelectedLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        setLocationError("Unable to access your location.");
      },
      {
        enableHighAccuracy: true,
      },
    );
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IAddressPayload>();

  useEffect(() => {
    if (address) {
      reset({
        address: address.address,
        city: address.city,
        state: address.state,
        zip: address.zip,
        label: address.label,
        isDefault: address.isDefault,
        lat: address.lat,
        lng: address.lng,
      });
    } else {
      reset({
        address: "",
        city: "",
        state: "",
        zip: "",
        label: "",
        isDefault: false,
        lat: 0,
        lng: 0,
      });
    }
  }, [address, reset]);

  const onSubmit = async (formData: AddressFormValues) => {
    if (!selectedLocation) {
      setLocationError("Please select your delivery location.");
      return;
    }

    try {
      setLocationError("");

      await mutateAsync({
        ...formData,
        lat: selectedLocation.lat,
        lng: selectedLocation.lng,
      });
    } catch {
      setLocationError("Failed to save address.");
    }
  };

  return (
    <Modal
      close={onClose}
      title={address ? "Edit Address" : "Add New Address"}
      description=""
      maxWeight="max-w-lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <Input
          id="label"
          label="Label"
          placeholder="Home, Work, etc."
          {...register("label", {
            required: "Address label is required",
          })}
          error={errors.label?.message}
        />

        <Input
          id="address"
          label="Street Address"
          {...register("address", {
            required: "Street address is required",
          })}
          error={errors.address?.message}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            id="city"
            label="City"
            {...register("city", {
              required: "City is required",
            })}
            error={errors.city?.message}
          />

          <Input
            id="state"
            label="State"
            {...register("state", {
              required: "State is required",
            })}
            error={errors.state?.message}
          />
        </div>

        <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2">
          <Input
            id="zip"
            label="ZIP Code"
            {...register("zip", {
              required: "ZIP code is required",
            })}
            error={errors.zip?.message}
          />

          <Input
            id="DefaultAddress"
            type="checkbox"
            label="Set as default"
            {...register("isDefault")}
          />
        </div>
        <AddressMap
          position={selectedLocation}
          onPositionChange={setSelectedLocation}
        />
        <Button type="button" onClick={handleGetCurrentLocation}>
          Use My Current Location
        </Button>

        {locationError && (
          <p className="text-sm text-red-500">{locationError}</p>
        )}

        <Button type="submit" fullWidth disabled={isPending}>
          {isPending ? "Saving..." : address ? "Update Address" : "Add Address"}
        </Button>
      </form>
    </Modal>
  );
};

export default AddressModalForm;
